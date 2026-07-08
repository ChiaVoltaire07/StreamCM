interface Video {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  premium: boolean;
}

interface CatalogGridProps {
  videos: Video[];
  onSelect: (video: Video) => void;
}

export function CatalogGrid({ videos, onSelect }: CatalogGridProps) {
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {videos.map((video) => (
        <div key={video.id} className="rounded-xl border border-border bg-secondary/60 p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-medium">{video.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{video.category}</p>
            </div>
            {video.premium ? <span className="rounded-full border border-border px-2 py-1 text-[11px] text-muted-foreground">Premium</span> : null}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{video.description}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{video.duration}</span>
            <button onClick={() => onSelect(video)} className="flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-sm text-primary-foreground">
              Watch
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
