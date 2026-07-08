import { Router } from 'express';
import { getPlaybackController, savePlaybackController } from './playback.controller.js';

const router = Router();

router.get('/:id', getPlaybackController);
router.post('/:id', savePlaybackController);

export default router;
