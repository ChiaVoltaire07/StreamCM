import { create } from 'zustand';

interface AuthStoreState {
  user: { name: string; email: string; role: string } | null;
  token: string | null;
  setAuth: (user: { name: string; email: string; role: string }, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStoreState>((set: (partial: Partial<AuthStoreState>) => void) => ({
  user: null,
  token: null,
  setAuth: (user: { name: string; email: string; role: string }, token: string) => set({ user, token }),
  clearAuth: () => set({ user: null, token: null })
}));
