export interface PlaybackSession {
  videoId: string;
  progressSeconds: number;
  quality: '240p' | '480p' | '720p';
  bookmarked: boolean;
}

const sessions: PlaybackSession[] = [];

export function getPlaybackSession(videoId: string) {
  return sessions.find((session) => session.videoId === videoId);
}

export function savePlaybackSession(videoId: string, progressSeconds: number, quality: PlaybackSession['quality'], bookmarked: boolean) {
  const existing = sessions.find((session) => session.videoId === videoId);
  if (existing) {
    existing.progressSeconds = progressSeconds;
    existing.quality = quality;
    existing.bookmarked = bookmarked;
    return existing;
  }

  const created: PlaybackSession = { videoId, progressSeconds, quality, bookmarked };
  sessions.push(created);
  return created;
}
