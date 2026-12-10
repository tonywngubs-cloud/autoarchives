/**
 * Vehicle Routes
 * Public VIN lookup and vehicle management
 */

import { Router, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { VinSchema, VehicleSchema, CreateVehicleSchema } from '@autoarchives/shared';
import { asyncHandler, NotFoundError } from '../middleware/errorHandler';
import { validationMiddleware } from '../middleware/validation';

const router: Router = Router();

/**
 * GET /api/v1/vehicles/:vin
 * Public VIN lookup - returns basic vehicle info and event count
 */
router.get('/:vin',
  validationMiddleware(VinSchema, 'params'),
  asyncHandler(async (req, res: Response) => {
    const { vin } = req.params;

    const vehicle = await db
      .selectFrom('vehicles')
      .selectAll()
      .where('vin', '=', vin)
      .executeTakeFirst();

    if (!vehicle) {
      throw new NotFoundError('Vehicle not found');
    }

    // Get event counts
    const [eventCounts] = await Promise.all([
      db
        .selectFrom('vehicle_events')
        .select(({ fn }) => [
          fn.count('id').as('totalEvents'),
          fn.count('id').filterWhere('event_type', '=', 'ACCIDENT').as('accidentCount'),
          fn.count('id').filterWhere('event_type', '=', 'CLAIM').as('claimCount'),
          fn.count('id').filterWhere('event_type', '=', 'TRANSFER').as('transferCount'),
          fn.count('id').filterWhere('event_type', '=', 'THEFT_FLAG').as('theftCount'),
          fn.count('id').filterWhere('event_type', '=', 'IMPORT').as('importCount'),
        ])
        .where('vin', '=', vin)
        .executeTakeFirst(),
    ]);

    // Get latest mileage
    const latestService = await db
      .selectFrom('vehicle_events')
      .select(['payload', 'created_at'])
      .where('vin', '=', vin)
      .where('event_type', '=', 'SERVICE')
      .orderBy('created_at', 'desc')
      .limit(1)
      .executeTakeFirst();

    const lastMileage = latestService?.payload ? (latestService.payload as any).mileage : null;

    res.json({
      ...vehicle,
      eventCount: Number(eventCounts?.totalEvents || 0),
      accidentCount: Number(eventCounts?.accidentCount || 0),
      claimCount: Number(eventCounts?.claimCount || 0),
      ownershipCount: Number(eventCounts?.transferCount || 0) + 1,
      theftFlagged: Number(eventCounts?.theftCount || 0) > 0,
      importCount: Number(eventCounts?.importCount || 0),
      lastMileage,
      lastServiceDate: latestService?.created_at || null,
    });
  })
);

/**
 * POST /api/v1/vehicles
 * Create vehicle record (internal/admin use)
 */
router.post('/',
  validationMiddleware(CreateVehicleSchema, 'body'),
  asyncHandler(async (req, res: Response) => {
    const data = req.body;

    const vehicle = await db
      .insertInto('vehicles')
      .values(data)
      .returningAll()
      .executeTakeFirstOrThrow();

    res.status(201).json(vehicle);
  })
);

/**
 * GET /api/v1/vehicles
 * List vehicles with pagination (admin)
 */
router.get('/',
  asyncHandler(async (req, res: Response) => {
    const page = Math.max(1, parseInt(req.query.page as string) || '1');
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || '20'));
    const offset = (page - 1) * limit;

    const [vehicles, totalResult] = await Promise.all([
      db
        .selectFrom('vehicles')
        .selectAll()
        .orderBy('created_at', 'desc')
        .limit(limit)
        .offset(offset)
        .execute(),
      db
        .selectFrom('vehicles')
        .select(({ fn }) => fn.count('id').as('count'))
        .executeTakeFirst(),
    ]);

    res.json({
      data: vehicles,
      pagination: {
        page,
        limit,
        total: Number(totalResult?.count || 0),
        totalPages: Math.ceil(Number(totalResult?.count || 0) / limit),
      },
    });
  })
);

export { router as vehicleRouter };