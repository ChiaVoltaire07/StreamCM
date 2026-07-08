import { Router } from 'express';
import { completeUploadController, listUploadSessionsController, prepareUploadController } from './uploads.controller.js';

const router = Router();

router.get('/', listUploadSessionsController);
router.post('/prepare', prepareUploadController);
router.post('/:id/complete', completeUploadController);

export default router;
