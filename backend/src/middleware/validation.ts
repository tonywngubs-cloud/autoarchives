/**
 * Validation Middleware
 * Zod schema validation for request body, query, params
 */

import { Request, Response, NextFunction } from 'express';
import { z, ZodSchema } from 'zod';
import { ApiErrorSchema } from '@autoarchives/shared';

export function validationMiddleware(schema: ZodSchema, source: 'body' | 'query' | 'params' = 'body') {
  return (req: Request, res: Response, next: NextFunction) => {
    const data = req[source];

    const result = schema.safeParse(data);

    if (!result.success) {
      const errors = result.error.errors.map(e => ({
        field: e.path.join('.'),
        message: e.message,
        code: e.code,
      }));

      return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Invalid request data',
        details: errors,
        requestId: req.requestId,
      } satisfies z.infer<typeof ApiErrorSchema>);
    }

    // Replace with validated/transformed data
    (req as any)[source] = result.data;
    next();
  };
}

/**
 * Validate multiple sources at once
 */
export function validateRequest(schemas: {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}) {
  return (req: Request, res: Response, next: NextFunction) => {
    const errors: Array<{ source: string; field: string; message: string }> = [];

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        errors.push(...result.error.errors.map(e => ({
          source: 'body',
          field: e.path.join('.'),
          message: e.message,
        })));
      } else {
        req.body = result.data;
      }
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        errors.push(...result.error.errors.map(e => ({
          source: 'query',
          field: e.path.join('.'),
          message: e.message,
        })));
      } else {
        req.query = result.data as any;
      }
    }

    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        errors.push(...result.error.errors.map(e => ({
          source: 'params',
          field: e.path.join('.'),
          message: e.message,
        })));
      } else {
        req.params = result.data as any;
      }
    }

    if (errors.length > 0) {
      return res.status(400).json({
        code: 'VALIDATION_ERROR',
        message: 'Invalid request data',
        details: errors,
        requestId: req.requestId,
      } satisfies z.infer<typeof ApiErrorSchema>);
    }

    next();
  };
}