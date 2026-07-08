import type { Request, Response, NextFunction } from 'express';

export function authGuard(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ 
      error: { 
        code: 'UNAUTHORIZED', 
        message: 'Missing or invalid authorization token' 
      } 
    });
  }

  const token = authHeader.split(' ')[1];
  
  // In a real app, verify JWT here. For MVP, just check token exists
  if (!token) {
    return res.status(401).json({ 
      error: { 
        code: 'UNAUTHORIZED', 
        message: 'Invalid token' 
      } 
    });
  }

  // Attach mock user to request (in real app, decode from JWT)
  (req as any).user = { 
    id: 'user-1', 
    email: 'demo@streamcm.local', 
    role: 'creator' 
  };

  next();
}