import { Router } from 'express';
import { getCatalogItemById, getCatalogItems } from './catalog.service.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ data: getCatalogItems(), meta: { total: getCatalogItems().length } });
});

router.get('/:id', (req, res) => {
  const item = getCatalogItemById(req.params.id);
  if (!item) {
    return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Video not found' } });
  }

  return res.json({ data: item });
});

export default router;
