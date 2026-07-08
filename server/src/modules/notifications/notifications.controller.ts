import type { Request, Response } from 'express';
import { getUserNotifications, markAsRead, getUnreadCount } from './notifications.service.js';

export function getNotificationsController(req: Request, res: Response) {
  try {
    const userId = (req as any).user?.id || 'user-1';
    const notifications = getUserNotifications(userId);
    res.json({ data: notifications, meta: { ok: true } });
  } catch (error) {
    res.status(500).json({ error: { code: 'NOTIFICATIONS_ERROR', message: 'Failed to fetch notifications' } });
  }
}

export function markAsReadController(req: Request, res: Response) {
  try {
    const { notificationId } = req.params;
    markAsRead(notificationId);
    res.json({ data: { ok: true }, meta: { ok: true } });
  } catch (error) {
    res.status(500).json({ error: { code: 'NOTIFICATIONS_ERROR', message: 'Failed to mark notification as read' } });
  }
}

export function getUnreadCountController(req: Request, res: Response) {
  try {
    const userId = (req as any).user?.id || 'user-1';
    const count = getUnreadCount(userId);
    res.json({ data: { count }, meta: { ok: true } });
  } catch (error) {
    res.status(500).json({ error: { code: 'NOTIFICATIONS_ERROR', message: 'Failed to get unread count' } });
  }
}