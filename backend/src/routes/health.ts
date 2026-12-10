/**
 * Health Check Routes
 * Public endpoints for monitoring and load balancer checks
 */

import { Router, Response } from 'express';
import { db, testConnection } from '../db';
import { ledgerService } from '../lib/ledger';
import { config } from '../config';
import { asyncHandler } from '../middleware/errorHandler';

const router: Router = Router();

/**
 * GET /api/health
 * Basic health check - used by load balancers
 */
router.get('/', asyncHandler(async (req, res: Response) => {
  const dbConnected = await testConnection();
  const ledgerCheck = await ledgerService.verifyChain();

  const status = dbConnected && ledgerCheck.valid ? 'ok' : 'degraded';

  res.json({
    status,
    timestamp: new Date().toISOString(),
    services: {
      database: dbConnected ? 'connected' : 'disconnected',
      ledger: ledgerCheck.valid ? 'verified' : 'unverified',
    },
    version: process.env.npm_package_version || '0.0.0',
  });
}));

/**
 * GET /api/health/ready
 * Readiness check - includes dependency checks
 */
router.get('/ready', asyncHandler(async (req, res: Response) => {
  const [dbConnected, ledgerCheck] = await Promise.all([
    testConnection(),
    ledgerService.verifyChain(),
  ]);

  const ready = dbConnected && ledgerCheck.valid;

  if (!ready) {
    return res.status(503).json({
      status: 'not ready',
      timestamp: new Date().toISOString(),
      services: {
        database: dbConnected ? 'connected' : 'disconnected',
        ledger: ledgerCheck.valid ? 'verified' : 'unverified',
      },
    });
  }

  res.json({
    status: 'ready',
    timestamp: new Date().toISOString(),
    services: {
      database: 'connected',
      ledger: 'verified',
    },
  });
}));

/**
 * GET /api/health/live
 * Liveness check - minimal check for Kubernetes
 */
router.get('/live', (req, res: Response) => {
  res.json({
    status: 'alive',
    timestamp: new Date().toISOString(),
  });
});

export { router as healthRouter };