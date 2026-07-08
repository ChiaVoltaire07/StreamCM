import { createUploadSession, completeUploadSession, getUploadSessions } from './uploads.service.js';
import { successResponse, errorResponse } from '../../utils/apiResponse.js';
import type { Request, Response } from 'express';

export function prepareUploadController(req: Request, res: Response) {
  try {
    const session = createUploadSession({
      title: typeof req.body?.title === 'string' ? req.body.title : 'Untitled upload',
      filename: typeof req.body?.filename === 'string' ? req.body.filename : 'video.mp4',
      ownerRole: typeof req.body?.role === 'string' ? (req.body.role as 'creator' | 'admin' | 'moderator' | 'viewer') : 'creator',
      sizeBytes: typeof req.body?.sizeBytes === 'number' ? req.body.sizeBytes : 0
    });
    res.json(successResponse({ uploadId: session.id, status: session.status, accepted: true }, { total: 1 }));
  } catch (error) {
    res.status(400).json(errorResponse('UPLOAD_ERROR', error instanceof Error ? error.message : 'Upload preparation failed'));
  }
}

export function completeUploadController(req: Request, res: Response) {
  try {
    const session = completeUploadSession(req.params.id);
    res.json(successResponse({ uploadId: session.id, status: session.status }, { total: 1 }));
  } catch (error) {
    res.status(404).json(errorResponse('UPLOAD_ERROR', error instanceof Error ? error.message : 'Upload completion failed'));
  }
}

export function listUploadSessionsController(_req: Request, res: Response) {
  res.json(successResponse(getUploadSessions(), { total: getUploadSessions().length }));
}
