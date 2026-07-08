import { LogIn, ShieldCheck, UploadCloud } from 'lucide-react';
import { CatalogGrid } from '../features/catalog/components/CatalogGrid';

interface Video {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  premium: boolean;
}

interface Recommendation {
  id: string;
  title: string;
  reason: string;
}

interface HomePageProps {
  videos: Video[];
  recommendations: Recommendation[];
  onRefresh: () => void;
  onSelectVideo: (video: Video) => void;
  onOpenLogin: () => void;
  onOpenUpload: () => void;
  onOpenModeration: () => void;
  statusText: string;
}

export function HomePage({ videos, recommendations, onRefresh, onSelectVideo, onOpenLogin, onOpenUpload, onOpenModeration, statusText }: HomePageProps) {
  return (
    <>
      <section className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 to-background p-6 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-primary">MVP experience</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">A local-first streaming experience for creators and viewers.</h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">This build follows the documented module boundaries with auth, catalog, upload, watch, and moderation flows.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={onOpenLogin} className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90">Get started</button>
              <button onClick={() => onRefresh()} className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">Browse catalog</button>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-background/70 px-4 py-3 text-sm">
            <p className="font-semibold">{statusText}</p>
            <p className="text-muted-foreground">Built for mobile-first creator viewing.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {recommendations.slice(0, 2).map((item) => (
                <span key={item.id} className="rounded-full border border-border px-2 py-1 text-[11px] text-muted-foreground">{item.title}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-2xl border border-border bg-background p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold">Featured videos</h3>
            <button onClick={onRefresh} className="text-sm font-medium text-primary">Refresh catalog</button>
          </div>
          <CatalogGrid videos={videos} onSelect={onSelectVideo} />
        </div>

        <div className="rounded-2xl border border-border bg-background p-5">
          <h3 className="text-lg font-semibold">Quick actions</h3>
          <div className="mt-4 space-y-3">
            <button onClick={onOpenLogin} className="flex w-full items-center gap-2 rounded-xl border border-border bg-secondary p-3 text-left text-foreground transition-colors hover:bg-accent">
              <LogIn size={16} />
              Sign in or create account
            </button>
            <button onClick={onOpenUpload} className="flex w-full items-center gap-2 rounded-xl border border-border bg-secondary p-3 text-left text-foreground transition-colors hover:bg-accent">
              <UploadCloud size={16} />
              Create upload session
            </button>
            <button onClick={onOpenModeration} className="flex w-full items-center gap-2 rounded-xl border border-border bg-secondary p-3 text-left text-foreground transition-colors hover:bg-accent">
              <ShieldCheck size={16} />
              Review moderation queue
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
