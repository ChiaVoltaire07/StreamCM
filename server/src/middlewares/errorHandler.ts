import type { ErrorRequestHandler } from 'express';
import { errorResponse } from '../utils/apiResponse.js';

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  res.status(500).json(errorResponse('INTERNAL_SERVER_ERROR', err instanceof Error ? err.message : 'Unexpected error'));
};
