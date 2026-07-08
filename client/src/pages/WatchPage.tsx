import { useAuth } from '../context/AuthContext';
import { VideoPlayer } from '../features/player/components/VideoPlayer';
import type { Video } from '../routes/AppRouter';

interface WatchPageProps {
  video: Video;
  onBack: () => void;
}

export function WatchPage({ video, onBack }: WatchPageProps) {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <button 
        onClick={onBack}
        className="mb-4 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:bg-accent"
      >
        ← Back to Home
      </button>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <VideoPlayer video={video} />
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <h2 className="text-lg font-semibold">{video.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{video.description}</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{video.category}</span>
              <span>{video.duration}</span>
              {video.premium && <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-yellow-500">Premium</span>}
            </div>
          </div>

          {user && (
            <div className="rounded-lg border border-border bg-card p-4">
              <h3 className="font-semibold">Watching as</h3>
              <p className="text-sm text-muted-foreground">{user.name} ({user.email})</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}