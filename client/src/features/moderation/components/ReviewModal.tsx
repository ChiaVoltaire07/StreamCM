import { type ReactNode } from 'react';
import { Dialog } from '../../../components/ui/dialog';

interface ReviewModalProps {
  item: {
    id: string;
    title: string;
    reason: string;
    status: string;
    reportedBy: string;
  };
  onClose: () => void;
}

export function ReviewModal({ item, onClose }: ReviewModalProps) {
  return (
    <Dialog isOpen={true} onClose={onClose} title="Review Flagged Content">
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold">{item.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">Content ID: {item.id}</p>
        </div>

        <div className="rounded-lg bg-secondary/50 p-4">
          <p className="text-sm"><span className="font-semibold">Reason:</span> {item.reason}</p>
          <p className="mt-2 text-sm"><span className="font-semibold">Reported by:</span> {item.reportedBy}</p>
          <p className="mt-2 text-sm"><span className="font-semibold">Status:</span> <span className="capitalize">{item.status}</span></p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Moderator Notes</label>
          <textarea 
            className="w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none focus:border-ring"
            rows={4}
            placeholder="Add your review notes here..."
          />
        </div>

        <div className="flex gap-2">
          <button 
            onClick={onClose}
            className="flex-1 rounded-full bg-green-500 px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
          >
            Approve
          </button>
          <button 
            onClick={onClose}
            className="flex-1 rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
          >
            Reject
          </button>
          <button 
            onClick={onClose}
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-accent"
          >
            Cancel
          </button>
        </div>
      </div>
    </Dialog>
  );
}