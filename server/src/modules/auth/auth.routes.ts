import { Router } from 'express';
import { loginUser, registerUser } from './auth.service.js';

const router = Router();

router.post('/register', (req, res) => {
  try {
    const result = registerUser(req.body);
    res.json({ data: result, meta: { ok: true } });
  } catch (error) {
    res.status(400).json({ error: { code: 'AUTH_ERROR', message: error instanceof Error ? error.message : 'Registration failed' } });
  }
});

router.post('/login', (req, res) => {
  try {
    const result = loginUser(req.body);
    res.json({ data: result, meta: { ok: true } });
  } catch (error) {
    res.status(401).json({ error: { code: 'AUTH_ERROR', message: error instanceof Error ? error.message : 'Login failed' } });
  }
});

export default router;
