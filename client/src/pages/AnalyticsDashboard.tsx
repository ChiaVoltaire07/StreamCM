import { useState, useEffect } from 'react';
import { TrendingUp, Eye, Clock, ThumbsUp } from 'lucide-react';

interface VideoStats {
  videoId: string;
  views: number;
  watchTime: number;
  averageWatchTime: number;
  completionRate: number;
  likes: number;
  shares: number;
}

export function AnalyticsDashboard() {
  const [stats, setStats] = useState<VideoStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  async function fetchAnalytics() {
    try {
      const response = await fetch('http://localhost:4000/api/v1/analytics/videos');
      const data = await response.json();
      if (data.data) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const totalViews = stats.reduce((sum, stat) => sum + stat.views, 0);
  const totalWatchTime = stats.reduce((sum, stat) => sum + stat.watchTime, 0);
  const avgCompletionRate = stats.length > 0 
    ? stats.reduce((sum, stat) => sum + stat.completionRate, 0) / stats.length 
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <h1 className="text-3xl font-semibold">Analytics Dashboard</h1>
      <p className="mt-2 text-muted-foreground">Track your content performance</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <Eye size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Views</p>
              <p className="text-2xl font-semibold">{totalViews.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Watch Time</p>
              <p className="text-2xl font-semibold">{Math.floor(totalWatchTime / 60)} min</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Completion</p>
              <p className="text-2xl font-semibold">{avgCompletionRate.toFixed(1)}%</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/10 p-3 text-primary">
              <ThumbsUp size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Engagement</p>
              <p className="text-2xl font-semibold">{stats.reduce((sum, stat) => sum + stat.likes + stat.shares, 0)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-border bg-card p-6">
        <h2 className="text-xl font-semibold">Video Performance</h2>
        <p className="mt-1 text-sm text-muted-foreground">Detailed breakdown by video</p>

        <div className="mt-6">
          {isLoading ? (
            <p className="text-center text-muted-foreground">Loading analytics...</p>
          ) : stats.length === 0 ? (
            <p className="text-center text-muted-foreground">No analytics data available yet</p>
          ) : (
            <div className="space-y-4">
              {stats.map((stat) => (
                <div key={stat.videoId} className="rounded-lg border border-border bg-secondary/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Video ID: {stat.videoId}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {stat.views} views • {Math.floor(stat.watchTime / 60)} min watch time
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{stat.completionRate.toFixed(1)}% completion</p>
                      <p className="text-xs text-muted-foreground">
                        {stat.likes} likes • {stat.shares} shares
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}