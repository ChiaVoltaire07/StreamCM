import { useEffect, useState } from 'react';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { CreatorStudioPage } from '../pages/CreatorStudioPage';
import { VideoPlayer } from '../features/player/components/VideoPlayer';
import { ModerationQueue } from '../features/moderation/components/ModerationQueue';
import { WatchPage } from '../pages/WatchPage';
import { AnalyticsDashboard } from '../pages/AnalyticsDashboard';
import { ThemeToggle } from '../components/shared/ThemeToggle';
import { NotificationBell } from '../features/notifications/components/NotificationBell';
import { APP_NAME } from '../lib/constants';
import { useUiStore } from '../store/uiStore';

export interface Video {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  premium: boolean;
}

export interface Recommendation {
  id: string;
  title: string;
  reason: string;
}

const initialVideos: Video[] = [
  { id: '1', title: 'Rise of the Night', category: 'Drama', description: 'A gripping city drama about ambition and survival.', duration: '42 min', premium: false },
  { id: '2', title: 'City Pulse', category: 'News', description: 'Fast-moving stories from Cameroon and beyond.', duration: '18 min', premium: false },
  { id: '3', title: 'Studio Sessions', category: 'Music', description: 'Live performances and creator interviews.', duration: '24 min', premium: true },
  { id: '4', title: 'The Creator Lab', category: 'Education', description: 'How independent creators build sustainable channels.', duration: '31 min', premium: false }
];

export function AppRouter() {
  const activeView = useUiStore((state) => state.activeView);
  const setActiveView = useUiStore((state) => state.setActiveView);
  const [videos, setVideos] = useState<Video[]>(initialVideos);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(initialVideos[0]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  useEffect(() => {
    void loadCatalog();
    void loadRecommendations();
  }, []);

  async function loadCatalog() {
    try {
      const payload = await fetch('http://localhost:4000/api/v1/catalog');
      const json = await payload.json();
      if (json.data) {
        setVideos(json.data);
        setSelectedVideo(json.data[0]);
      }
    } catch (error) {
      console.error('Catalog fetch failed', error);
    }
  }

  async function loadRecommendations() {
    try {
      const payload = await fetch('http://localhost:4000/api/v1/recommendations');
      const json = await payload.json();
      if (json.data) {
        setRecommendations(json.data);
      }
    } catch (error) {
      console.error('Recommendations fetch failed', error);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">{APP_NAME}</p>
            <h1 className="text-xl font-semibold tracking-tight">Creator-first streaming for Cameroon</h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <NotificationBell />
            <button onClick={() => setActiveView('home')} className="rounded-full border border-border px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Home</button>
            <button onClick={() => setActiveView('login')} className="rounded-full border border-border px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Login</button>
            <button onClick={() => setActiveView('signup')} className="rounded-full border border-border px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Sign Up</button>
            <button onClick={() => setActiveView('upload')} className="rounded-full border border-border px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Upload</button>
            <button onClick={() => setActiveView('moderation')} className="rounded-full border border-border px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Moderation</button>
            <button onClick={() => setActiveView('analytics')} className="rounded-full border border-border px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent">Analytics</button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 md:px-6">
        {activeView === 'home' && (
          <HomePage
            videos={videos}
            recommendations={recommendations}
            onRefresh={() => { void loadCatalog(); void loadRecommendations(); }}
            onSelectVideo={(video) => { setSelectedVideo(video); setActiveView('watch'); }}
            onOpenLogin={() => setActiveView('login')}
            onOpenUpload={() => setActiveView('upload')}
            onOpenModeration={() => setActiveView('moderation')}
            statusText="Local demo mode"
          />
        )}
        {activeView === 'login' && <LoginPage onAuthenticated={() => setActiveView('home')} onSwitchToSignup={() => setActiveView('signup')} />}
        {activeView === 'signup' && <SignupPage onAuthenticated={() => setActiveView('home')} onSwitchToLogin={() => setActiveView('login')} />}
        {activeView === 'upload' && <CreatorStudioPage />}
        {activeView === 'watch' && selectedVideo && <WatchPage video={selectedVideo} onBack={() => setActiveView('home')} />}
        {activeView === 'moderation' && <ModerationQueue />}
        {activeView === 'analytics' && <AnalyticsDashboard />}
      </main>
    </div>
  );
}
