export interface ModerationItem {
  id: string;
  title: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

const moderationQueue: ModerationItem[] = [
  { id: 'm1', title: 'Studio Sessions', reason: 'Needs title review', status: 'pending' },
  { id: 'm2', title: 'The Creator Lab', reason: 'Needs thumbnail review', status: 'pending' }
];

export function getModerationQueue() {
  return moderationQueue;
}

export function reviewModerationItem(id: string, decision: 'approved' | 'rejected') {
  const item = moderationQueue.find((entry) => entry.id === id);
  if (!item) {
    throw new Error('Moderation item not found');
  }

  item.status = decision;
  return item;
}
