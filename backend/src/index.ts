/**
 * AutoArchives Core API Entry Point
 * Express server with middleware, routes, and error handling
 */

import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import { config } from './config';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { authMiddleware } from './middleware/auth';
import { rbacMiddleware } from './middleware/rbac';
import { validationMiddleware } from './middleware/validation';
import { requestIdMiddleware } from './middleware/requestId';
import { healthRouter } from './routes/health';
import { vehicleRouter } from './routes/vehicles';
import { eventRouter } from './routes/events';
import { paymentRouter } from './routes/payments';
import { reportRouter } from './routes/reports';
import { adminRouter } from './routes/admin';
import { partnerRouter } from './routes/partners';
import { ledgerService } from './lib/ledger';

const app: express.Express = express();

// Trust proxy for rate limiting behind reverse proxy
app.set('trust proxy', 1);

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
    },
  },
}));

// CORS - configure for production domains
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { code: 'RATE_LIMITED', message: 'Too many requests, please try again later' },
});
app.use(limiter);

// Stricter rate limit for payment endpoints
const paymentLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { code: 'RATE_LIMITED', message: 'Too many payment attempts, please try again later' },
});

// Body parsing
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Request ID middleware (must be early)
app.use(requestIdMiddleware);

// Health check (no auth, no rate limit)
app.use('/api/health', healthRouter);

// API routes with versioning
const apiPrefix = `/api/${config.apiVersion}`;

// Public routes (no auth required)
app.use(`${apiPrefix}/vehicles`, vehicleRouter);
app.use(`${apiPrefix}/reports`, reportRouter);

// Authenticated routes
app.use(`${apiPrefix}/events`, authMiddleware, eventRouter);
app.use(`${apiPrefix}/payments`, authMiddleware, paymentLimiter, paymentRouter);
app.use(`${apiPrefix}/admin`, authMiddleware, rbacMiddleware(['ADMIN']), adminRouter);
app.use(`${apiPrefix}/partners`, partnerRouter); // Secret-code auth handled in route

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Graceful shutdown
let server: ReturnType<typeof app.listen>;

async function start() {
  try {
    // Verify ledger integrity on startup
    try {
      const ledgerOk = await ledgerService.verifyChain();
      if (!ledgerOk.valid) {
        console.error('⚠️  LEDGER INTEGRITY CHECK FAILED:', ledgerOk.tamperedIndex);
        // Don't exit - allow admin to investigate
      } else {
        console.log('✅ Ledger integrity verified');
      }
    } catch (error) {
      console.warn('⚠️  Database unavailable; ledger verification skipped:', (error as Error).message);
    }

    server = app.listen(config.port, () => {
      console.log(`🚀 AutoArchives API running on port ${config.port}`);
      console.log(`📍 Environment: ${config.nodeEnv}`);
      console.log(`🔗 Health: http://localhost:${config.port}/api/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

async function shutdown(signal: string) {
  console.log(`\n${signal} received. Shutting down gracefully...`);
  if (server) {
    server.close(() => {
      console.log('HTTP server closed');
      process.exit(0);
    });
    // Force close after 10s
    setTimeout(() => {
      console.error('Forced shutdown');
      process.exit(1);
    }, 10000);
  }
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

start();

export { app };