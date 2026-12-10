/**
 * Events Routes
 * Vehicle event logging (service, accident, claim, transfer, etc.)
 */

import { Router, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { CreateVehicleEventSchema, VehicleEventSchema } from '@autoarchives/shared';
import { asyncHandler, ValidationError, NotFoundError } from '../middleware/errorHandler';
import { validationMiddleware } from '../middleware/validation';
import { ledgerService } from '../lib/ledger';
import { generateId } from '@autoarchives/shared';

const router: Router = Router();

/**
 * POST /api/v1/events/service
 * Log a service record (mechanic/garage)
 */
router.post('/service',
  validationMiddleware(CreateVehicleEventSchema, 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventData = req.body;

    // Verify actor is a partner (mechanic)
    if (!req.partner || req.partner.type !== 'GARAGE') {
      throw new ValidationError('Only garages can log service events');
    }

    // Add partner ID to actor
    eventData.actor.partnerId = req.partner.id;
    eventData.id = generateId();

    const event = await ledgerService.createEvent(eventData);

    res.status(201).json(event);
  })
);

/**
 * POST /api/v1/events/claim
 * Log an insurance claim (insurer)
 */
router.post('/claim',
  validationMiddleware(CreateVehicleEventSchema, 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventData = req.body;

    if (!req.partner || req.partner.type !== 'INSURER') {
      throw new ValidationError('Only insurers can log claim events');
    }

    eventData.actor.partnerId = req.partner.id;
    eventData.id = generateId();

    const event = await ledgerService.createEvent(eventData);

    res.status(201).json(event);
  })
);

/**
 * POST /api/v1/events/accident
 * Log an accident (owner)
 */
router.post('/accident',
  validationMiddleware(CreateVehicleEventSchema, 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventData = req.body;

    if (!req.user) {
      throw new ValidationError('Authentication required');
    }

    eventData.actor.userId = req.user.id;
    eventData.id = generateId();

    const event = await ledgerService.createEvent(eventData);

    res.status(201).json(event);
  })
);

/**
 * POST /api/v1/events/inspection
 * Log an inspection (mechanic/garage)
 */
router.post('/inspection',
  validationMiddleware(CreateVehicleEventSchema, 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventData = req.body;

    if (!req.partner || req.partner.type !== 'GARAGE') {
      throw new ValidationError('Only garages can log inspection events');
    }

    eventData.actor.partnerId = req.partner.id;
    eventData.id = generateId();

    const event = await ledgerService.createEvent(eventData);

    res.status(201).json(event);
  })
);

/**
 * POST /api/v1/events/transfer
 * Log ownership transfer (owner/dealership)
 */
router.post('/transfer',
  validationMiddleware(CreateVehicleEventSchema, 'body'),
  asyncHandler(async (req, res: Response) => {
    const eventData = req.body;

    if (!req.user && !req.partner) {
      throw new ValidationError('Authentication required');
    }

    if (req.user) eventData.actor.userId = req.user.id;
    if (req.partner) eventData.actor.partnerId = req.partner.id;
    eventData.id = generateId();

    const event = await ledgerService.createEvent(eventData);

    res.status(201).json(event);
  })
);

/**
 * GET /api/v1/events/:vin
 * Get all events for a VIN (paginated)
 */
router.get('/:vin',
  asyncHandler(async (req, res: Response) => {
    const { vin } = req.params;
    const page = Math.max(1, parseInt(req.query.page as string) || '1');
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || '50'));

    const result = await ledgerService.getEventsForVin(vin, page, limit);

    res.json({
      data: result.events,
      pagination: {
        page,
        limit,
        total: result.total,
        totalPages: Math.ceil(result.total / limit),
      },
    });
  })
);

/**
 * GET /api/v1/events/id/:eventId
 * Get single event by ID
 */
router.get('/id/:eventId',
  asyncHandler(async (req, res: Response) => {
    const { eventId } = req.params;

    const event = await ledgerService.getEventById(eventId);

    if (!event) {
      throw new NotFoundError('Event not found');
    }

    res.json(event);
  })
);

export { router as eventRouter };