import { useState, useEffect } from 'react';
import { useDebounce } from '../../../hooks/useDebounce';
import type { Video } from '../../../types';

interface UseSearchOptions {
  onError?: (error: string) => void;
}

export function useSearch(options: UseSearchOptions = {}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Video[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    async function search() {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }

      setIsSearching(true);
      try {
        const response = await fetch(`http://localhost:4000/api/v1/catalog/search?q=${encodeURIComponent(debouncedQuery)}`);
        const data = await response.json();
        
        if (data.data) {
          setResults(data.data);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Search failed';
        options.onError?.(message);
      } finally {
        setIsSearching(false);
      }
    }

    void search();
  }, [debouncedQuery, options.onError]);

  return { query, setQuery, results, isSearching };
}