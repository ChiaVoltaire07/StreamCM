// TanStack Query configuration placeholder
// In production, install @tanstack/react-query and configure

export const queryClient = {
  getQueryData: () => null,
  setQueryData: () => {},
  invalidateQueries: () => {},
  prefetchQuery: async () => null
};

// When TanStack Query is installed:
// import { QueryClient } from '@tanstack/react-query';
// export const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       staleTime: 1000 * 60 * 5, // 5 minutes
//       retry: 1
//     }
//   }
// });