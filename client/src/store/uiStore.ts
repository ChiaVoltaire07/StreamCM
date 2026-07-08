import { create } from 'zustand';

interface UiStoreState {
  activeView: 'home' | 'login' | 'signup' | 'upload' | 'watch' | 'moderation' | 'analytics';
  setActiveView: (view: UiStoreState['activeView']) => void;
}

export const useUiStore = create<UiStoreState>((set: (partial: Partial<UiStoreState>) => void) => ({
  activeView: 'home',
  setActiveView: (view: UiStoreState['activeView']) => set({ activeView: view })
}));
