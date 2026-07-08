import { Router } from 'express';
import { getVideoAnalyticsController, getAllVideoAnalyticsController, getUserAnalyticsController, getTrendingVideosController } from './analytics.controller.js';

const router = Router();

router.get('/videos/:videoId', getVideoAnalyticsController);
router.get('/videos', getAllVideoAnalyticsController);
router.get('/users/me', getUserAnalyticsController);
router.get('/trending', getTrendingVideosController);

export default router;