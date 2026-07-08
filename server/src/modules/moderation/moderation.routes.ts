import { Router } from 'express';
import { listModerationQueueController, reviewModerationController } from './moderation.controller.js';

const router = Router();

router.get('/queue', listModerationQueueController);
router.post('/:id/review', reviewModerationController);

export default router;
