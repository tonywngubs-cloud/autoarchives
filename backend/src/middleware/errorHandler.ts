/**
 * Error Handler Middleware
 * Centralized error handling with proper logging and response formatting
 */

import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { ApiErrorSchema } from '@autoarchives/shared';
import { config } from '../config';

export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public statusCode: number = 500,
    public details?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super('NOT_FOUND', message, 404);
    this.name = 'NotFoundError';
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: unknown) {
    super('VALIDATION_ERROR', message, 400, details);
    this.name = 'ValidationError';
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super('UNAUTHORIZED', message, 401);
    this.name = 'UnauthorizedError';
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super('FORBIDDEN', message, 403);
    this.name = 'ForbiddenError';
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Resource conflict') {
    super('CONFLICT', message, 409);
    this.name = 'ConflictError';
  }
}

/**
 * Global error handler
 */
export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  // Log error
  const logLevel = config.logLevel;
  const logData = {
    requestId: req.requestId,
    method: req.method,
    path: req.path,
    error: err.name,
    message: err.message,
    stack: config.nodeEnv === 'development' ? err.stack : undefined,
  };

  if (err instanceof AppError && err.statusCode < 500) {
    console.warn('Client error:', logData);
  } else {
    console.error('Server error:', logData);
  }

  // Known application errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      code: err.code,
      message: err.message,
      details: err.details,
      requestId: req.requestId,
    } satisfies z.infer<typeof ApiErrorSchema>);
  }

  // Zod validation errors
  if (err instanceof z.ZodError) {
    return res.status(400).json({
      code: 'VALIDATION_ERROR',
      message: 'Invalid request data',
      details: err.errors.map(e => ({
        field: e.path.join('.'),
        message: e.message,
        code: e.code,
      })),
      requestId: req.requestId,
    } satisfies z.infer<typeof ApiErrorSchema>);
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      code: 'INVALID_TOKEN',
      message: 'Invalid or expired token',
      requestId: req.requestId,
    } satisfies z.infer<typeof ApiErrorSchema>);
  }

  // Database errors (PostgreSQL)
  if (err.message.includes('duplicate key')) {
    return res.status(409).json({
      code: 'CONFLICT',
      message: 'Resource already exists',
      requestId: req.requestId,
    } satisfies z.infer<typeof ApiErrorSchema>);
  }

  if (err.message.includes('foreign key constraint')) {
    return res.status(400).json({
      code: 'VALIDATION_ERROR',
      message: 'Referenced resource does not exist',
      requestId: req.requestId,
    } satisfies z.infer<typeof ApiErrorSchema>);
  }

  // Unknown error - don't leak details in production
  return res.status(500).json({
    code: 'INTERNAL_ERROR',
    message: config.nodeEnv === 'production' ? 'An unexpected error occurred' : err.message,
    requestId: req.requestId,
  } satisfies z.infer<typeof ApiErrorSchema>);
}

/**
 * 404 handler for unmatched routes
 */
export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    code: 'NOT_FOUND',
    message: `Route ${req.method} ${req.path} not found`,
    requestId: req.requestId,
  } satisfies z.infer<typeof ApiErrorSchema>);
}

/**
 * Async wrapper to catch errors in route handlers
 */
export function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}