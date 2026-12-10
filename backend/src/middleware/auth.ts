/**
 * Authentication Middleware
 * Validates JWT access tokens
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';

export interface JwtPayload {
  sub: string; // user ID
  email: string;
  role: string;
  verified: boolean;
  type: 'access' | 'refresh';
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      code: 'UNAUTHORIZED',
      message: 'Missing or invalid authorization header',
      requestId: req.requestId,
    });
  }

  const token = authHeader.slice(7);

  try {
    const payload = jwt.verify(token, config.jwt.secret) as JwtPayload;

    if (payload.type !== 'access') {
      return res.status(401).json({
        code: 'INVALID_TOKEN',
        message: 'Invalid token type',
        requestId: req.requestId,
      });
    }

    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
      verified: payload.verified,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        code: 'TOKEN_EXPIRED',
        message: 'Access token expired',
        requestId: req.requestId,
      });
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        code: 'INVALID_TOKEN',
        message: 'Invalid access token',
        requestId: req.requestId,
      });
    }
    return res.status(500).json({
      code: 'AUTH_ERROR',
      message: 'Authentication error',
      requestId: req.requestId,
    });
  }
}

/**
 * Optional auth - doesn't fail if no token
 */
export function optionalAuthMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }

  const token = authHeader.slice(7);

  try {
    const payload = jwt.verify(token, config.jwt.secret) as JwtPayload;

    if (payload.type === 'access') {
      req.user = {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
        verified: payload.verified,
      };
    }
  } catch {
    // Ignore invalid tokens for optional auth
  }

  next();
}

/**
 * Generate access token
 */
export function generateAccessToken(payload: Omit<JwtPayload, 'type'>): string {
  return jwt.sign({ ...payload, type: 'access' }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
}

/**
 * Generate refresh token
 */
export function generateRefreshToken(payload: Omit<JwtPayload, 'type'>): string {
  return jwt.sign({ ...payload, type: 'refresh' }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn,
  });
}

/**
 * Verify refresh token
 */
export function verifyRefreshToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, config.jwt.refreshSecret) as JwtPayload;
  } catch {
    return null;
  }
}