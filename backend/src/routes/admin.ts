/**
 * Admin Routes
 * Conflict review, event verification, partner management
 */

import { Router, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { UuidSchema, VerificationStatusSchema, VerificationStatus } from '@autoarchives/shared';
import { asyncHandler, NotFoundError, ValidationError } from '../middleware/errorHandler';
import { validationMiddleware } from '../middleware/validation';
import { ledgerService } from '../lib/ledger';
import { generateId } from '@autoarchives/shared';

const router: Router = Router();

/**
 * GET /api/v1/admin/conflicts
 * Get all flagged conflicts across the platform
 */
router.get('/conflicts',
  asyncHandler(async (req, res: Response) => {
    // Find events with conflicting information
    // For MVP: return events with PENDING verification that have multiple sources
    const events = await db
      .selectFrom('vehicle_events')
      .selectAll()
      .where('verification_status', '=', 'PENDING')
      .orderBy('created_at', 'desc')
      .limit(100)
      .execute();

    // Group by VIN and look for conflicts
    const conflicts = [];
    const byVin = new Map<string, typeof events>();

    for (const event of events) {
      if (!byVin.has(event.vin)) byVin.set(event.vin, []);
      byVin.get(event.vin)!.push(event);
    }

    for (const [vin, vinEvents] of byVin) {
      if (vinEvents.length > 1) {
        // Check for conflicts
        const accidentEvents = vinEvents.filter(e => e.event_type === 'ACCIDENT');
        const claimEvents = vinEvents.filter(e => e.event_type === 'CLAIM');
        const serviceEvents = vinEvents.filter(e => e.event_type === 'SERVICE');

        if (accidentEvents.length > 0 && claimEvents.length > 0) {
          conflicts.push({
            vin,
            type: 'ACCIDENT_CLAIM_MISMATCH',
            severity: 'HIGH',
            events: [...accidentEvents, ...claimEvents].map(e => ({
              id: e.id,
              type: e.event_type,
              actor: e.actor_role,
              date: e.created_at,
            })),
          });
        }

        // Check mileage conflicts
        const mileages = serviceEvents.map(e => (e.payload as any).mileage).filter(Boolean);
        if (mileages.length > 1) {
          const sorted = mileages.sort((a, b) => a - b);
          for (let i = 1; i < sorted.length; i++) {
            if (sorted[i] < sorted[i - 1]) {
              conflicts.push({
                vin,
                type: 'ODOMETER_ROLLBACK',
                severity: 'CRITICAL',
                events: serviceEvents.map(e => ({
                  id: e.id,
                  type: 'SERVICE',
                  actor: e.actor_role,
                  mileage: (e.payload as any).mileage,
                  date: e.created_at,
                })),
              });
              break;
            }
          }
        }
      }
    }

    res.json({ conflicts });
  })
);

/**
 * GET /api/v1/admin/events/:eventId
 * Get event details for verification
 */
router.get('/events/:eventId',
  validationMiddleware(UuidSchema, 'params'),
  asyncHandler(async (req, res: Response) => {
    const { eventId } = req.params;

    const event = await ledgerService.getEventById(eventId);

    if (!event) {
      throw new NotFoundError('Event not found');
    }

    // Get vehicle info
    const vehicle = await db
      .selectFrom('vehicles')
      .selectAll()
      .where('vin', '=', event.vin)
      .executeTakeFirst();

    // Get all events for this VIN for context
    const allEvents = await ledgerService.getEventsForVin(event.vin, 1, 50);

    res.json({ event, vehicle, allEvents: allEvents.events });
  })
);

/**
 * POST /api/v1/admin/events/:eventId/verify
 * Verify or reject an event
 */
router.post('/events/:eventId/verify',
  validationMiddleware(UuidSchema, 'params'),
  validationMiddleware(z.object({
    verdict: VerificationStatusSchema,
    notes: z.string().max(1000).optional(),
  }), 'body'),
  asyncHandler(async (req, res: Response) => {
    const { eventId } = req.params;
    const { verdict, notes } = req.body;

    if (!['GOLD_VERIFIED', 'REJECTED', 'FAKE'].includes(verdict)) {
      throw new ValidationError('Invalid verdict. Must be GOLD_VERIFIED, REJECTED, or FAKE');
    }

    const event = await ledgerService.verifyEvent(eventId, req.user!.id, verdict as VerificationStatus, notes);

    if (!event) {
      throw new NotFoundError('Event not found');
    }

    // Log audit trail
    await db
      .insertInto('audit_logs')
      .values({
        id: generateId(),
        actor_type: 'ADMIN',
        actor_id: req.user!.id,
        action: 'VERIFY_EVENT',
        target_type: 'EVENT',
        target_id: eventId,
        details: { verdict, notes },
        ip_address: req.ip,
        user_agent: req.get('User-Agent'),
      })
      .execute();

    res.json({ event, message: `Event marked as ${verdict}` });
  })
);

/**
 * GET /api/v1/admin/partners
 * List all partners
 */
router.get('/partners',
  asyncHandler(async (req, res: Response) => {
    const partners = await db
      .selectFrom('partners')
      .selectAll()
      .orderBy('created_at', 'desc')
      .execute();

    // Get event counts per partner
    const partnerIds = partners.map(p => p.id);
    const eventCounts = await db
      .selectFrom('vehicle_events')
      .select(['actor_partner_id', (db) => db.fn.count('id').as('count')])
      .where('actor_partner_id', 'in', partnerIds)
      .groupBy('actor_partner_id')
      .execute();

    const countMap = new Map(eventCounts.map(c => [c.actor_partner_id, Number(c.count)]));

    res.json({
      partners: partners.map(p => ({
        ...p,
        secret_code_hash: undefined, // Never return hash
        eventCount: countMap.get(p.id) || 0,
      })),
    });
  })
);

/**
 * POST /api/v1/admin/partners
 * Create new partner and issue secret code
 */
router.post('/partners',
  asyncHandler(async (req, res: Response) => {
    const schema = z.object({
      name: z.string().min(1).max(100),
      type: z.enum(['INSURER', 'GARAGE', 'DEALERSHIP', 'GOVT']),
      contactEmail: z.string().email(),
      contactPhone: z.string().optional(),
    });

    const data = schema.parse(req.body);

    // Generate secret code
    const prefix = data.type.slice(0, 3).toUpperCase();
    const secretCode = `${prefix}-BW-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
    const secretCodeHash = await import('bcryptjs').then(m => m.hash(secretCode, 12));

    const partner = await db
      .insertInto('partners')
      .values({
        id: generateId(),
        name: data.name,
        type: data.type,
        secret_code_hash: secretCodeHash,
        contact_email: data.contactEmail,
        contact_phone: data.contactPhone,
        status: 'ACTIVE',
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    // Log audit
    await db
      .insertInto('audit_logs')
      .values({
        id: generateId(),
        actor_type: 'ADMIN',
        actor_id: req.user!.id,
        action: 'CREATE_PARTNER',
        target_type: 'PARTNER',
        target_id: partner.id,
        details: { name: data.name, type: data.type },
        ip_address: req.ip,
        user_agent: req.get('User-Agent'),
      })
      .execute();

    res.status(201).json({
      partner: { ...partner, secret_code_hash: undefined },
      secretCode, // Only returned once!
    });
  })
);

/**
 * POST /api/v1/admin/partners/:partnerId/block
 * Block a partner
 */
router.post('/partners/:partnerId/block',
  validationMiddleware(UuidSchema, 'params'),
  asyncHandler(async (req, res: Response) => {
    const { partnerId } = req.params;

    await db
      .updateTable('partners')
      .set({ status: 'SUSPENDED', updated_at: new Date().toISOString() })
      .where('id', '=', partnerId)
      .execute();

    // Log audit
    await db
      .insertInto('audit_logs')
      .values({
        id: generateId(),
        actor_type: 'ADMIN',
        actor_id: req.user!.id,
        action: 'BLOCK_PARTNER',
        target_type: 'PARTNER',
        target_id: partnerId,
        ip_address: req.ip,
        user_agent: req.get('User-Agent'),
      })
      .execute();

    res.json({ message: 'Partner blocked' });
  })
);

/**
 * POST /api/v1/admin/partners/:partnerId/activate
 * Reactivate a partner
 */
router.post('/partners/:partnerId/activate',
  validationMiddleware(UuidSchema, 'params'),
  asyncHandler(async (req, res: Response) => {
    const { partnerId } = req.params;

    await db
      .updateTable('partners')
      .set({ status: 'ACTIVE', updated_at: new Date().toISOString() })
      .where('id', '=', partnerId)
      .execute();

    // Log audit
    await db
      .insertInto('audit_logs')
      .values({
        id: generateId(),
        actor_type: 'ADMIN',
        actor_id: req.user!.id,
        action: 'ACTIVATE_PARTNER',
        target_type: 'PARTNER',
        target_id: partnerId,
        ip_address: req.ip,
        user_agent: req.get('User-Agent'),
      })
      .execute();

    res.json({ message: 'Partner activated' });
  })
);

/**
 * GET /api/v1/admin/audit
 * Get audit logs (paginated)
 */
router.get('/audit',
  asyncHandler(async (req, res: Response) => {
    const page = Math.max(1, parseInt(req.query.page as string) || '1');
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || '50'));
    const offset = (page - 1) * limit;

    const [logs, totalResult] = await Promise.all([
      db
        .selectFrom('audit_logs')
        .selectAll()
        .orderBy('created_at', 'desc')
        .limit(limit)
        .offset(offset)
        .execute(),
      db
        .selectFrom('audit_logs')
        .select(({ fn }) => fn.count('id').as('count'))
        .executeTakeFirst(),
    ]);

    res.json({
      data: logs,
      pagination: {
        page,
        limit,
        total: Number(totalResult?.count || 0),
        totalPages: Math.ceil(Number(totalResult?.count || 0) / limit),
      },
    });
  })
);

/**
 * POST /api/v1/admin/ledger/verify
 * Trigger full ledger verification
 */
router.post('/ledger/verify',
  asyncHandler(async (req, res: Response) => {
    const result = await ledgerService.verifyAllChains();

    // Log audit
    await db
      .insertInto('audit_logs')
      .values({
        id: generateId(),
        actor_type: 'ADMIN',
        actor_id: req.user!.id,
        action: 'LEDGER_VERIFY',
        target_type: 'SYSTEM',
        details: result,
        ip_address: req.ip,
        user_agent: req.get('User-Agent'),
      })
      .execute();

    res.json(result);
  })
);

/**
 * GET /api/v1/admin/stats
 * Platform statistics
 */
router.get('/stats',
  asyncHandler(async (req, res: Response) => {
    const [
      vehicleCount,
      eventCount,
      userCount,
      partnerCount,
      paymentCount,
      reportCount,
    ] = await Promise.all([
      db.selectFrom('vehicles').select(({ fn }) => fn.count('id').as('count')).executeTakeFirst(),
      db.selectFrom('vehicle_events').select(({ fn }) => fn.count('id').as('count')).executeTakeFirst(),
      db.selectFrom('users').select(({ fn }) => fn.count('id').as('count')).executeTakeFirst(),
      db.selectFrom('partners').select(({ fn }) => fn.count('id').as('count')).executeTakeFirst(),
      db.selectFrom('payments').select(({ fn }) => fn.count('id').as('count')).executeTakeFirst(),
      db.selectFrom('reports').select(({ fn }) => fn.count('id').as('count')).executeTakeFirst(),
    ]);

    // Event type breakdown
    const eventTypes = await db
      .selectFrom('vehicle_events')
      .select(['event_type', (db) => db.fn.count('id').as('count')])
      .groupBy('event_type')
      .execute();

    res.json({
      vehicles: Number(vehicleCount?.count || 0),
      events: Number(eventCount?.count || 0),
      users: Number(userCount?.count || 0),
      partners: Number(partnerCount?.count || 0),
      payments: Number(paymentCount?.count || 0),
      reports: Number(reportCount?.count || 0),
      eventTypes: eventTypes.map(e => ({ type: e.event_type, count: Number(e.count) })),
    });
  })
);

export { router as adminRouter };