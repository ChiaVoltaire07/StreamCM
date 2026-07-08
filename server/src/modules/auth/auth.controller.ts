import { loginUser, registerUser } from './auth.service.js';
import { successResponse, errorResponse } from '../../utils/apiResponse.js';
import type { Request, Response } from 'express';

export function registerController(req: Request, res: Response) {
  try {
    const result = registerUser(req.body);
    res.json(successResponse(result, { ok: true }));
  } catch (error) {
    res.status(400).json(errorResponse('AUTH_ERROR', error instanceof Error ? error.message : 'Registration failed'));
  }
}

export function loginController(req: Request, res: Response) {
  try {
    const result = loginUser(req.body);
    res.json(successResponse(result, { ok: true }));
  } catch (error) {
    res.status(401).json(errorResponse('AUTH_ERROR', error instanceof Error ? error.message : 'Login failed'));
  }
}
