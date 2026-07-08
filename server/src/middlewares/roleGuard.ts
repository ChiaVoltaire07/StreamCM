import type { Request, Response, NextFunction } from 'express';

type UserRole = 'viewer' | 'creator' | 'moderator' | 'admin';

export function roleGuard(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    
    if (!user) {
      return res.status(401).json({ 
        error: { 
          code: 'UNAUTHORIZED', 
          message: 'User not authenticated' 
        } 
      });
    }

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ 
        error: { 
          code: 'FORBIDDEN', 
          message: `Access denied. Required roles: ${allowedRoles.join(', ')}` 
        } 
      });
    }

    next();
  };
}