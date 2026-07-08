import { useState, useEffect } from 'react';

type MediaQuery = '(min-width: 640px)' | '(min-width: 768px)' | '(min-width: 1024px)' | '(min-width: 1280px)';

const queries: Record<MediaQuery, MediaQueryList> = {
  '(min-width: 640px)': window.matchMedia('(min-width: 640px)'),
  '(min-width: 768px)': window.matchMedia('(min-width: 768px)'),
  '(min-width: 1024px)': window.matchMedia('(min-width: 1024px)'),
  '(min-width: 1280px)': window.matchMedia('(min-width: 1280px)')
};

export function useMediaQuery(query: MediaQuery): boolean {
  const [matches, setMatches] = useState(queries[query].matches);

  useEffect(() => {
    const mediaQuery = queries[query];
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);
    
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

export function useIsMobile(): boolean {
  return !useMediaQuery('(min-width: 768px)');
}

export function useIsTablet(): boolean {
  return useMediaQuery('(min-width: 768px)') && !useMediaQuery('(min-width: 1024px)');
}

export function useIsDesktop(): boolean {
  return useMediaQuery('(min-width: 1024px)');
}