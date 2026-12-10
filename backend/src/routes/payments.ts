/**
 * Payment Routes
 * Payment initiation, webhooks, and status
 */

import { Router, Response } from 'express';
import { db } from '../db';
import { z } from 'zod';
import { InitiatePaymentSchema, PaymentSchema, PaymentStatus } from '@autoarchives/shared';
import { asyncHandler, NotFoundError, ValidationError } from '../middleware/errorHandler';
import { validationMiddleware } from '../middleware/validation';
import { config } from '../config';
import { generateId } from '@autoarchives/shared';

const router: Router = Router();

/**
 * POST /api/v1/payments/initiate
 * Initiate payment for a vehicle report
 */
router.post('/initiate',
  validationMiddleware(InitiatePaymentSchema, 'body'),
  asyncHandler(async (req, res: Response) => {
    const { vin, method, userId } = req.body;

    // Verify vehicle exists
    const vehicle = await db
      .selectFrom('vehicles')
      .select('vin')
      .where('vin', '=', vin)
      .executeTakeFirst();

    if (!vehicle) {
      throw new NotFoundError('Vehicle not found');
    }

    // Check for existing pending payment
    const existing = await db
      .selectFrom('payments')
      .select('id')
      .where('vin', '=', vin)
      .where('user_id', '=', userId || req.user!.id)
      .where('status', '=', 'PENDING')
      .executeTakeFirst();

    if (existing) {
      return res.json({
        paymentId: existing.id,
        message: 'Pending payment already exists',
      });
    }

    const amount = 4900; // P49 in thebe
    const paymentId = generateId();

    // Create payment record
    const payment = await db
      .insertInto('payments')
      .values({
        id: paymentId,
        user_id: userId || req.user!.id,
        vin,
        amount,
        method,
        status: 'PENDING',
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    // TODO: Integrate with payment providers (Orange Money, MyZaka, Stripe)
    // For now, return mock payment URL
    const paymentUrl = `${config.corsOrigin}/payment/${paymentId}`;

    res.status(201).json({
      paymentId,
      amount,
      currency: 'BWP',
      method,
      paymentUrl,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 min
    });
  })
);

/**
 * GET /api/v1/payments/:paymentId
 * Get payment status
 */
router.get('/:paymentId',
  asyncHandler(async (req, res: Response) => {
    const { paymentId } = req.params;

    const payment = await db
      .selectFrom('payments')
      .selectAll()
      .where('id', '=', paymentId)
      .executeTakeFirst();

    if (!payment) {
      throw new NotFoundError('Payment not found');
    }

    // Check ownership
    if (payment.user_id !== req.user!.id && req.user!.role !== 'ADMIN') {
      throw new ValidationError('Not authorized to view this payment');
    }

    res.json(payment);
  })
);

/**
 * POST /api/v1/payments/webhook/orange-money
 * Orange Money webhook
 */
router.post('/webhook/orange-money',
  asyncHandler(async (req, res: Response) => {
    // TODO: Verify webhook signature
    const { transactionId, status, amount, reference } = req.body;

    await db
      .updateTable('payments')
      .set({
        status: status === 'SUCCESS' ? 'COMPLETED' : 'FAILED',
        provider_ref: transactionId,
        webhook_data: req.body,
        completed_at: status === 'SUCCESS' ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .where('provider_ref', '=', transactionId)
      .orWhere('id', '=', reference)
      .execute();

    res.json({ received: true });
  })
);

/**
 * POST /api/v1/payments/webhook/myzaka
 * MyZaka webhook
 */
router.post('/webhook/myzaka',
  asyncHandler(async (req, res: Response) => {
    // TODO: Verify webhook signature
    const { transaction_id, status, amount, reference } = req.body;

    await db
      .updateTable('payments')
      .set({
        status: status === 'completed' ? 'COMPLETED' : 'FAILED',
        provider_ref: transaction_id,
        webhook_data: req.body,
        completed_at: status === 'completed' ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .where('provider_ref', '=', transaction_id)
      .orWhere('id', '=', reference)
      .execute();

    res.json({ received: true });
  })
);

/**
 * POST /api/v1/payments/webhook/stripe
 * Stripe webhook
 */
router.post('/webhook/stripe',
  asyncHandler(async (req, res: Response) => {
    // TODO: Verify Stripe signature
    const event = req.body;

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object;
      await db
        .updateTable('payments')
        .set({
          status: 'COMPLETED',
          provider_ref: paymentIntent.id,
          webhook_data: event,
          completed_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .where('provider_ref', '=', paymentIntent.id)
        .execute();
    } else if (event.type === 'payment_intent.payment_failed') {
      const paymentIntent = event.data.object;
      await db
        .updateTable('payments')
        .set({
          status: 'FAILED',
          webhook_data: event,
          updated_at: new Date().toISOString(),
        })
        .where('provider_ref', '=', paymentIntent.id)
        .execute();
    }

    res.json({ received: true });
  })
);

export { router as paymentRouter };