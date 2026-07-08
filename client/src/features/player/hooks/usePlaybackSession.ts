import { useState, useEffect } from 'react';
import type { Video } from '../../../types';

interface PlaybackState {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
}

export function usePlaybackSession(video: Video | null) {
  const [state, setState] = useState<PlaybackState>({
    currentTime: 0,
    duration: 0,
    isPlaying: false,
    volume: 1,
    isMuted: false
  });

  useEffect(() => {
    if (!video) return;
    
    // Reset state when video changes
    setState({
      currentTime: 0,
      duration: 0,
      isPlaying: false,
      volume: 1,
      isMuted: false
    });
  }, [video?.id]);

  function togglePlay() {
    setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }

  function updateCurrentTime(time: number) {
    setState(prev => ({ ...prev, currentTime: time }));
  }

  function updateDuration(duration: number) {
    setState(prev => ({ ...prev, duration }));
  }

  function setVolume(volume: number) {
    setState(prev => ({ ...prev, volume, isMuted: volume === 0 }));
  }

  function toggleMute() {
    setState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  }

  return {
    ...state,
    togglePlay,
    updateCurrentTime,
    updateDuration,
    setVolume,
    toggleMute
  };
}