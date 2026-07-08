import { useState, useEffect } from 'react';
import type { Video } from '../../../types';

interface UseCatalogOptions {
  onError?: (error: string) => void;
}

export function useCatalog(options: UseCatalogOptions = {}) {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchCatalog() {
      try {
        const response = await fetch('http://localhost:4000/api/v1/catalog');
        const data = await response.json();
        
        if (data.data) {
          setVideos(data.data);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch catalog';
        setError(message);
        options.onError?.(message);
      } finally {
        setIsLoading(false);
      }
    }

    void fetchCatalog();
  }, [options.onError]);

  return { videos, isLoading, error, refetch: () => setIsLoading(true) };
}