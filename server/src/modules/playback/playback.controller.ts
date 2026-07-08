import { getPlaybackSession, savePlaybackSession } from './playback.service.js';
import { successResponse, errorResponse } from '../../utils/apiResponse.js';
import type { Request, Response } from 'express';

export function getPlaybackController(req: Request, res: Response) {
  const session = getPlaybackSession(req.params.id);
  if (!session) {
    res.json(successResponse({ videoId: req.params.id, progressSeconds: 0, quality: '480p', bookmarked: false }, { total: 1 }));
    return;
  }

  res.json(successResponse(session, { total: 1 }));
}

export function savePlaybackController(req: Request, res: Response) {
  try {
    const session = savePlaybackSession(
      req.params.id,
      typeof req.body?.progressSeconds === 'number' ? req.body.progressSeconds : 0,
      req.body?.quality === '720p' ? '720p' : req.body?.quality === '240p' ? '240p' : '480p',
      Boolean(req.body?.bookmarked)
    );

    res.json(successResponse(session, { total: 1 }));
  } catch (error) {
    res.status(400).json(errorResponse('PLAYBACK_ERROR', error instanceof Error ? error.message : 'Playback update failed'));
  }
}
