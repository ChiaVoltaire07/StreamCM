import type { ReactNode } from 'react';

interface FlaggedItem {
  id: string;
  title: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'approved' | 'rejected';
  reportedBy: string;
}

interface FlaggedQueueProps {
  items: FlaggedItem[];
  onReview: (item: FlaggedItem) => void;
}

export function FlaggedQueue({ items, onReview }: FlaggedQueueProps) {
  const pendingItems = items.filter(item => item.status === 'pending');
  const reviewedItems = items.filter(item => item.status !== 'pending');

  return (
    <div className="space-y-6">
      {pendingItems.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Pending Review ({pendingItems.length})
          </h3>
          <div className="space-y-3">
            {pendingItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-xl border border-border bg-secondary/50 p-4">
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.reason}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Reported by: {item.reportedBy}</p>
                </div>
                <button 
                  onClick={() => onReview(item)}
                  className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Review
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {reviewedItems.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Previously Reviewed ({reviewedItems.length})
          </h3>
          <div className="space-y-3">
            {reviewedItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-xl border border-border bg-secondary/30 p-4 opacity-75">
                <div className="flex-1">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.reason}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Status: <span className="capitalize">{item.status}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {items.length === 0 && (
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <p className="text-muted-foreground">No flagged content to review</p>
        </div>
      )}
    </div>
  );
}