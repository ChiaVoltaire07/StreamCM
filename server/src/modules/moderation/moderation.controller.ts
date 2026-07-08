import { getModerationQueue, reviewModerationItem } from './moderation.service.js';
import { successResponse, errorResponse } from '../../utils/apiResponse.js';
import type { Request, Response } from 'express';

export function listModerationQueueController(_req: Request, res: Response) {
  res.json(successResponse(getModerationQueue(), { total: getModerationQueue().length }));
}

export function reviewModerationController(req: Request, res: Response) {
  try {
    const item = reviewModerationItem(req.params.id, req.body?.decision === 'rejected' ? 'rejected' : 'approved');
    res.json(successResponse(item, { total: 1 }));
  } catch (error) {
    res.status(404).json(errorResponse('MODERATION_ERROR', error instanceof Error ? error.message : 'Review failed'));
  }
}
