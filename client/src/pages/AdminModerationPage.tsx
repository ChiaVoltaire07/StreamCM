import { useState } from 'react';
import { ReviewModal } from '../features/moderation/components/ReviewModal';
import { FlaggedQueue } from '../features/moderation/components/FlaggedQueue';

interface AdminModerationPageProps {
  onBack: () => void;
}

export function AdminModerationPage({ onBack }: AdminModerationPageProps) {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const flaggedItems: Array<{
    id: string;
    title: string;
    reason: string;
    status: 'pending' | 'reviewed' | 'approved' | 'rejected';
    reportedBy: string;
  }> = [
    { id: '1', title: 'Studio Sessions', reason: 'Copyright claim', status: 'pending', reportedBy: 'user@example.com' },
    { id: '2', title: 'The Creator Lab', reason: 'Inappropriate content', status: 'pending', reportedBy: 'viewer@example.com' },
    { id: '3', title: 'City Pulse', reason: 'Misleading title', status: 'reviewed', reportedBy: 'admin@example.com' }
  ];

  function handleReview(item: any) {
    setSelectedItem(item);
    setIsReviewModalOpen(true);
  }

  function handleCloseModal() {
    setIsReviewModalOpen(false);
    setSelectedItem(null);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <button 
        onClick={onBack}
        className="mb-4 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:bg-accent"
      >
        ← Back to Home
      </button>

      <div className="rounded-lg border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Admin Moderation Panel</h1>
            <p className="mt-1 text-sm text-muted-foreground">Review and manage flagged content</p>
          </div>
          <div className="flex gap-2">
            <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-sm text-yellow-500">
              {flaggedItems.filter(item => item.status === 'pending').length} Pending
            </span>
            <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-500">
              {flaggedItems.filter(item => item.status === 'reviewed').length} Reviewed
            </span>
          </div>
        </div>

        <div className="mt-6">
          <FlaggedQueue items={flaggedItems} onReview={handleReview} />
        </div>
      </div>

      {isReviewModalOpen && selectedItem && (
        <ReviewModal item={selectedItem} onClose={handleCloseModal} />
      )}
    </div>
  );
}