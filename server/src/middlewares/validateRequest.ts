import type { Request, Response, NextFunction } from 'express';

export function validateRequest(schema: { parse: (value: unknown) => unknown }) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: error instanceof Error ? error.message : 'Validation failed'
        }
      });
    }
  };
}
