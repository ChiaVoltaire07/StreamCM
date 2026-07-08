export interface VideoAnalytics {
  videoId: string;
  views: number;
  watchTime: number; // in seconds
  averageWatchTime: number;
  completionRate: number; // percentage
  likes: number;
  shares: number;
}

export interface UserAnalytics {
  userId: string;
  totalWatchTime: number;
  videosWatched: number;
  favoriteCategory: string;
  lastActive: Date;
}

let videoAnalytics: Map<string, VideoAnalytics> = new Map();
let userAnalytics: Map<string, UserAnalytics> = new Map();

export function trackVideoView(videoId: string, watchTime: number, completed: boolean): void {
  const existing = videoAnalytics.get(videoId) || {
    videoId,
    views: 0,
    watchTime: 0,
    averageWatchTime: 0,
    completionRate: 0,
    likes: 0,
    shares: 0
  };

  existing.views += 1;
  existing.watchTime += watchTime;
  existing.averageWatchTime = existing.watchTime / existing.views;
  existing.completionRate = completed ? 100 : existing.completionRate;

  videoAnalytics.set(videoId, existing);
}

export function getVideoAnalytics(videoId: string): VideoAnalytics | null {
  return videoAnalytics.get(videoId) || null;
}

export function getAllVideoAnalytics(): VideoAnalytics[] {
  return Array.from(videoAnalytics.values()).sort((a, b) => b.views - a.views);
}

export function trackUserActivity(userId: string, watchTime: number, category: string): void {
  const existing = userAnalytics.get(userId) || {
    userId,
    totalWatchTime: 0,
    videosWatched: 0,
    favoriteCategory: category,
    lastActive: new Date()
  };

  existing.totalWatchTime += watchTime;
  existing.videosWatched += 1;
  existing.favoriteCategory = category;
  existing.lastActive = new Date();

  userAnalytics.set(userId, existing);
}

export function getUserAnalytics(userId: string): UserAnalytics | null {
  return userAnalytics.get(userId) || null;
}

export function getTrendingVideos(limit: number = 10): VideoAnalytics[] {
  return Array.from(videoAnalytics.values())
    .sort((a, b) => b.views - a.views)
    .slice(0, limit);
}