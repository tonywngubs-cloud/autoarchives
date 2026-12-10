/**
 * Role-Based Access Control Middleware
 * Enforces permissions based on user role
 */

import { Request, Response, NextFunction } from 'express';
import { USER_ROLES, UserRole } from '@autoarchives/shared';

const ROLE_HIERARCHY: Record<UserRole, number> = {
  BUYER: 1,
  OWNER: 2,
  INSURER: 3,
  MECHANIC: 4,
  ADMIN: 10,
};

/**
 * Middleware factory for role-based access
 * @param allowedRoles - Roles that can access this route
 */
export function rbacMiddleware(allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        code: 'UNAUTHORIZED',
        message: 'Authentication required',
        requestId: req.requestId,
      });
    }

    const userRole = req.user.role as UserRole;

    if (!USER_ROLES.includes(userRole)) {
      return res.status(403).json({
        code: 'FORBIDDEN',
        message: 'Invalid role',
        requestId: req.requestId,
      });
    }

    const userLevel = ROLE_HIERARCHY[userRole];
    const requiredLevel = Math.max(...allowedRoles.map(r => ROLE_HIERARCHY[r]));

    if (userLevel < requiredLevel) {
      return res.status(403).json({
        code: 'FORBIDDEN',
        message: 'Insufficient permissions',
        requestId: req.requestId,
      });
    }

    next();
  };
}

/**
 * Check if user has specific role
 */
export function hasRole(userRole: UserRole, requiredRoles: UserRole[]): boolean {
  const userLevel = ROLE_HIERARCHY[userRole];
  const requiredLevel = Math.max(...requiredRoles.map(r => ROLE_HIERARCHY[r]));
  return userLevel >= requiredLevel;
}

/**
 * Middleware to check ownership of resource
 * Assumes req.params.id or req.body.userId exists
 */
export function ownershipMiddleware(getResourceUserId: (req: Request) => string | Promise<string>) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        code: 'UNAUTHORIZED',
        message: 'Authentication required',
        requestId: req.requestId,
      });
    }

    // Admins bypass ownership checks
    if (req.user.role === 'ADMIN') {
      return next();
    }

    try {
      const resourceUserId = await getResourceUserId(req);

      if (resourceUserId !== req.user.id) {
        return res.status(403).json({
          code: 'FORBIDDEN',
          message: 'Not authorized to access this resource',
          requestId: req.requestId,
        });
      }

      next();
    } catch {
      return res.status(500).json({
        code: 'AUTH_ERROR',
        message: 'Error checking ownership',
        requestId: req.requestId,
      });
    }
  };
}

/**
 * Partner role check (for secret-code authenticated partners)
 */
export function partnerRbacMiddleware(allowedTypes: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.partner) {
      return res.status(401).json({
        code: 'UNAUTHORIZED',
        message: 'Partner authentication required',
        requestId: req.requestId,
      });
    }

    if (!allowedTypes.includes(req.partner.type)) {
      return res.status(403).json({
        code: 'FORBIDDEN',
        message: `Partner type ${req.partner.type} not authorized for this action`,
        requestId: req.requestId,
      });
    }

    next();
  };
}