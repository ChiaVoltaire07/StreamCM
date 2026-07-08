import { Router } from 'express';
import { getNotificationsController, markAsReadController, getUnreadCountController } from './notifications.controller.js';

const router = Router();

router.get('/', getNotificationsController);
router.patch('/:notificationId/read', markAsReadController);
router.get('/unread-count', getUnreadCountController);

export default router;