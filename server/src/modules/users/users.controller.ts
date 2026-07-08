import type { Request, Response } from 'express';
import { getUserProfileMock } from './users.service.js';

export function getUserProfileController(req: Request, res: Response) {
  try {
    const profile = getUserProfileMock();
    res.json({ data: profile, meta: { ok: true } });
  } catch (error) {
    res.status(500).json({ error: { code: 'USERS_ERROR', message: error instanceof Error ? error.message : 'Failed to fetch user profile' } });
  }
}