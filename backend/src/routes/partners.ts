/**
 * Partner Routes
 * Secret-code authentication for insurers, garages, dealerships
 */

import { Router, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { VinSchema, UuidSchema, SecretCodeAuthSchema } from '@autoarchives/shared';
import { asyncHandler, ValidationError, UnauthorizedError, NotFoundError } from '../middleware/errorHandler';
import { validationMiddleware } from '../middleware/validation';
import bcrypt from 'bcryptjs';
import { generateId } from '@autoarchives/shared';

const router: Router = Router();

/**
 * Middleware: Validate secret code and attach partner to request
 */
async function partnerAuthMiddleware(req: any, res: Response, next: Function) {
  const { secretCode, vin } = req.body;

  if (!secretCode) {
    throw new ValidationError('Secret code required');
  }

  // Find partner by type prefix in secret code
  const prefix = secretCode.split('-')[0];
  const partnerTypeMap: Record<string, string> = {
    'INS': 'INSURER',
    'GAR': 'GARAGE',
    'DEA': 'DEALERSHIP',
    'GOV': 'GOVT',
  };

  const partnerType = partnerTypeMap[prefix];
  if (!partnerType) {
    throw new UnauthorizedError('Invalid secret code format');
  }

  const partners = await db
    .selectFrom('partners')
    .selectAll()
    .where('type', '=', partnerType)
    .where('status', '=', 'ACTIVE')
    .execute();

  // Verify secret code against hashes
  let matchedPartner = null;
  for (const partner of partners) {
    const valid = await bcrypt.compare(secretCode, partner.secret_code_hash);
    if (valid) {
      matchedPartner = partner;
      break;
    }
  }

  if (!matchedPartner) {
    throw new UnauthorizedError('Invalid or expired secret code');
  }

  req.partner = {
    id: matchedPartner.id,
    name: matchedPartner.name,
    type: matchedPartner.type,
  };

  // Attach VIN for convenience
  if (vin) {
    req.body.vin = vin;
  }

  next();
}

/**
 * POST /api/v1/partners/auth
 * Validate secret code (for form entry page)
 */
router.post('/auth',
  validationMiddleware(SecretCodeAuthSchema, 'body'),
  asyncHandler(async (req, res: Response) => {
    const { secretCode, vin } = req.body;

    const prefix = secretCode.split('-')[0];
    const partnerTypeMap: Record<string, string> = {
      'INS': 'INSURER',
      'GAR': 'GARAGE',
      'DEA': 'DEALERSHIP',
      'GOV': 'GOVT',
    };

    const partnerType = partnerTypeMap[prefix];
    if (!partnerType) {
      throw new UnauthorizedError('Invalid secret code format');
    }

    const partners = await db
      .selectFrom('partners')
      .selectAll()
      .where('type', '=', partnerType)
      .where('status', '=', 'ACTIVE')
      .execute();

    let matchedPartner = null;
    for (const partner of partners) {
      const valid = await bcrypt.compare(secretCode, partner.secret_code_hash);
      if (valid) {
        matchedPartner = partner;
        break;
      }
    }

    if (!matchedPartner) {
      throw new UnauthorizedError('Invalid or expired secret code');
    }

    // Verify VIN exists if provided
    if (vin) {
      const vehicle = await db
        .selectFrom('vehicles')
        .select('vin')
        .where('vin', '=', vin)
        .executeTakeFirst();

      if (!vehicle) {
        throw new NotFoundError('Vehicle not found');
      }
    }

    res.json({
      authenticated: true,
      partner: {
        id: matchedPartner.id,
        name: matchedPartner.name,
        type: matchedPartner.type,
      },
      allowedEvents: getAllowedEvents(matchedPartner.type),
      vin,
    });
  })
);

/**
 * POST /api/v1/partners/events/service
 * Log service event (garage)
 */
router.post('/events/service',
  partnerAuthMiddleware,
  validationMiddleware(z.object({
    vin: VinSchema,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    mileage: z.number().int().nonnegative(),
    description: z.string().min(1).max(1000),
    parts: z.array(z.string().max(100)).optional(),
    labourHours: z.number().positive().optional(),
    cost: z.number().int().nonnegative().optional(),
    photos: z.array(z.string().url()).max(10),
    documents: z.array(z.string().url()).max(10),
    garageId: z.string().uuid().optional(),
    garageName: z.string().max(100).optional(),
    country: z.string().length(2),
  }), 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventId = generateId();
    const now = new Date().toISOString();

    // Import ledger service dynamically to avoid circular dependency
    const { ledgerService } = await import('../lib/ledger');

    const event = await ledgerService.createEvent({
      id: eventId,
      vin: req.body.vin,
      eventType: 'SERVICE',
      actor: { role: 'MECHANIC', partnerId: req.partner!.id },
      payload: req.body,
    });

    res.status(201).json(event);
  })
);

/**
 * POST /api/v1/partners/events/claim
 * Log insurance claim (insurer)
 */
router.post('/events/claim',
  partnerAuthMiddleware,
  validationMiddleware(z.object({
    vin: VinSchema,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    claimNumber: z.string().min(1).max(50),
    damageAmount: z.number().int().nonnegative(),
    description: z.string().min(1).max(1000),
    photos: z.array(z.string().url()).max(10),
    documents: z.array(z.string().url()).max(10),
    status: z.enum(['SUBMITTED', 'ASSESSED', 'PAID', 'DENIED']),
    country: z.string().length(2),
  }), 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventId = generateId();

    const { ledgerService } = await import('../lib/ledger');

    const event = await ledgerService.createEvent({
      id: eventId,
      vin: req.body.vin,
      eventType: 'CLAIM',
      actor: { role: 'INSURER', partnerId: req.partner!.id },
      payload: req.body,
    });

    res.status(201).json(event);
  })
);

/**
 * POST /api/v1/partners/events/inspection
 * Log inspection (garage)
 */
router.post('/events/inspection',
  partnerAuthMiddleware,
  validationMiddleware(z.object({
    vin: VinSchema,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    mileage: z.number().int().nonnegative(),
    result: z.enum(['PASS', 'FAIL', 'CONDITIONAL']),
    notes: z.string().max(1000).optional(),
    photos: z.array(z.string().url()).max(10),
    documents: z.array(z.string().url()).max(10),
    inspectorId: z.string().uuid().optional(),
    inspectionCenter: z.string().max(100).optional(),
    country: z.string().length(2),
  }), 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventId = generateId();

    const { ledgerService } = await import('../lib/ledger');

    const event = await ledgerService.createEvent({
      id: eventId,
      vin: req.body.vin,
      eventType: 'INSPECTION',
      actor: { role: 'MECHANIC', partnerId: req.partner!.id },
      payload: req.body,
    });

    res.status(201).json(event);
  })
);

/**
 * POST /api/v1/partners/events/transfer
 * Log ownership transfer (dealership)
 */
router.post('/events/transfer',
  partnerAuthMiddleware,
  validationMiddleware(z.object({
    vin: VinSchema,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    fromOwnerId: z.string().uuid().optional(),
    toOwnerId: z.string().uuid().optional(),
    fromPartnerId: z.string().uuid().optional(),
    toPartnerId: z.string().uuid().optional(),
    salePrice: z.number().int().nonnegative().optional(),
    documents: z.array(z.string().url()).max(10),
    country: z.string().length(2),
  }), 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventId = generateId();

    const { ledgerService } = await import('../lib/ledger');

    const event = await ledgerService.createEvent({
      id: eventId,
      vin: req.body.vin,
      eventType: 'TRANSFER',
      actor: { role: 'DEALERSHIP', partnerId: req.partner!.id },
      payload: req.body,
    });

    res.status(201).json(event);
  })
);

/**
 * GET /api/v1/partners/verify/:vin
 * Quick mileage check for mechanics
 */
router.get('/verify/:vin',
  partnerAuthMiddleware,
  validationMiddleware(VinSchema, 'params'),
  asyncHandler(async (req, res: Response) => {
    const { vin } = req.params;

    const events = await db
      .selectFrom('vehicle_events')
      .select(['event_type', 'payload', 'created_at', 'actor_partner_id'])
      .where('vin', '=', vin)
      .where('event_type', 'in', ['SERVICE', 'INSPECTION', 'CLAIM'])
      .orderBy('created_at', 'asc')
      .execute();

    // Extract mileage timeline
    const mileageTimeline = events
      .filter(e => (e.payload as any).mileage != null)
      .map(e => ({
        date: e.created_at,
        mileage: (e.payload as any).mileage,
        type: e.event_type,
        partnerId: e.actor_partner_id,
      }));

    // Check for anomalies
    const anomalies = [];
    for (let i = 1; i < mileageTimeline.length; i++) {
      const prev = mileageTimeline[i - 1];
      const curr = mileageTimeline[i];

      if (curr.mileage < prev.mileage) {
        anomalies.push({
          type: 'ODOMETER_ROLLBACK',
          message: `Mileage decreased from ${prev.mileage.toLocaleString()} to ${curr.mileage.toLocaleString()} between ${prev.date} and ${curr.date}`,
          severity: 'CRITICAL',
        });
      }

      const daysDiff = (new Date(curr.date).getTime() - new Date(prev.date).getTime()) / (1000 * 60 * 60 * 24);
      const kmPerDay = (curr.mileage - prev.mileage) / daysDiff;
      if (kmPerDay > 500) { // > 500 km/day average
        anomalies.push({
          type: 'IMPOSSIBLE_MILEAGE_JUMP',
          message: `Implausible mileage increase: ${(curr.mileage - prev.mileage).toLocaleString()} km in ${Math.round(daysDiff)} days (${Math.round(kmPerDay)} km/day)`,
          severity: 'WARNING',
        });
      }
    }

    res.json({
      vin,
      mileageTimeline,
      anomalies,
      lastMileage: mileageTimeline[mileageTimeline.length - 1]?.mileage || null,
      eventCount: events.length,
    });
  })
);

function getAllowedEvents(partnerType: string): string[] {
  switch (partnerType) {
    case 'INSURER': return ['CLAIM'];
    case 'GARAGE': return ['SERVICE', 'INSPECTION'];
    case 'DEALERSHIP': return ['TRANSFER', 'SERVICE'];
    case 'GOVT': return ['CLAIM', 'SERVICE', 'INSPECTION', 'TRANSFER', 'ACCIDENT', 'IMPORT', 'THEFT_FLAG'];
    default: return [];
  }
}

export { router as partnerRouter };