// Notification worker
// Processes notification jobs from the notification queue

import { notificationQueue } from '../queues/notificationQueue.js';

async function processNotificationJob(notificationId: string) {
  try {
    console.log(`Processing notification: ${notificationId}`);
    const result = await notificationQueue.process(notificationId);
    console.log(`Notification sent: ${notificationId}`, result);
    return result;
  } catch (error) {
    console.error(`Notification failed: ${notificationId}`, error);
    throw error;
  }
}

// Worker loop
async function startNotificationWorker() {
  console.log('Notification worker started');
  
  // In production, this would continuously poll the queue
  // For MVP, we'll just log that the worker is ready
  console.log('Waiting for notification jobs...');
}

// Start worker if this file is run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  startNotificationWorker().catch(console.error);
}

export { processNotificationJob, startNotificationWorker };