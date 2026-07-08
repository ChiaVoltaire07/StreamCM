import { getCatalogItemById, getCatalogItems } from './catalog.service.js';
import { successResponse, errorResponse } from '../../utils/apiResponse.js';
import type { Request, Response } from 'express';

export function listCatalogController(_req: Request, res: Response) {
  res.json(successResponse(getCatalogItems(), { total: getCatalogItems().length }));
}

export function getCatalogItemController(req: Request, res: Response) {
  const item = getCatalogItemById(req.params.id);
  if (!item) {
    res.status(404).json(errorResponse('NOT_FOUND', 'Video not found'));
    return;
  }

  res.json(successResponse(item, { total: 1 }));
}
