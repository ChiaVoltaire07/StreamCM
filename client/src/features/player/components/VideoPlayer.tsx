import { useEffect, useState } from 'react';
import { QualitySelector } from './QualitySelector';
import { ResumePrompt } from './ResumePrompt';

interface VideoPlayerProps {
  video: {
    id: string;
    title: string;
    description: string;
    category: string;
  };
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  const [quality, setQuality] = useState<'240p' | '480p' | '720p'>('480p');
  const [progressSeconds, setProgressSeconds] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:4000/api/v1/playback/${video.id}`)
      .then((response) => response.json())
      .then((payload) => {
        if (payload.data?.progressSeconds) {
          setProgressSeconds(payload.data.progressSeconds);
          setQuality(payload.data.quality ?? '480p');
          setBookmarked(Boolean(payload.data.bookmarked));
        }
      })
      .catch((error) => console.error('Playback fetch failed', error));
  }, [video.id]);

  async function persistPlayback(nextProgress: number) {
    await fetch(`http://localhost:4000/api/v1/playback/${video.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progressSeconds: nextProgress, quality, bookmarked })
    });
  }

  return (
    <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-2xl border border-border bg-background p-5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{video.category}</span>
        </div>
        <h3 className="mt-3 text-2xl font-semibold">{video.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{video.description}</p>
        <QualitySelector value={quality} onChange={(nextQuality) => {
          setQuality(nextQuality);
          void persistPlayback(progressSeconds);
        }} />
        <div className="mt-4 aspect-video rounded-2xl border border-border bg-secondary/70 p-4">
          <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-border bg-background">
            <div className="text-center">
              <p className="font-medium">Adaptive playback view</p>
              <p className="text-sm text-muted-foreground">This UI is ready for HLS playback integration.</p>
            </div>
          </div>
        </div>
        {progressSeconds > 0 ? <ResumePrompt progressSeconds={progressSeconds} onResume={() => { void persistPlayback(progressSeconds); }} /> : null}
        <button onClick={() => {
          const next = bookmarked ? false : true;
          setBookmarked(next);
          void persistPlayback(progressSeconds);
        }} className="mt-3 rounded-full border border-border px-3 py-1 text-sm">
          {bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
      </div>

      <div className="rounded-2xl border border-border bg-background p-5">
        <h4 className="text-lg font-semibold">Recommended next</h4>
        <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
          <li>• Continue watching from the last saved position</li>
          <li>• Switch between 240p, 480p, and 720p streams</li>
          <li>• Keep the video progress synced for returning viewers</li>
        </ul>
      </div>
    </section>
  );
}
