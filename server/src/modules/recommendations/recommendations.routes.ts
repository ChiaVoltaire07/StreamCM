import { Router } from 'express';
import { getRecommendations } from './recommendations.service.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ data: getRecommendations(), meta: { total: getRecommendations().length } });
});

export default router;
