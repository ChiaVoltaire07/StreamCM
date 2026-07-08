export interface Notification {
  id: string;
  userId: string;
  type: 'upload_complete' | 'moderation_decision' | 'new_recommendation' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

let notifications: Notification[] = [];

export function createNotification(input: Omit<Notification, 'id' | 'createdAt' | 'read'>): Notification {
  const notification: Notification = {
    id: `notif-${Date.now()}-${Math.random()}`,
    ...input,
    read: false,
    createdAt: new Date()
  };
  notifications.push(notification);
  return notification;
}

export function getUserNotifications(userId: string): Notification[] {
  return notifications.filter(n => n.userId === userId).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function markAsRead(notificationId: string): void {
  const notification = notifications.find(n => n.id === notificationId);
  if (notification) {
    notification.read = true;
  }
}

export function getUnreadCount(userId: string): number {
  return notifications.filter(n => n.userId === userId && !n.read).length;
}