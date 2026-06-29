import { storage } from '@/utils/storage';

export interface PlayerState {
  currentAnimeId?: number;
  currentEpisode?: number;
  progress?: number;
  provider?: string;
  quality?: string;
  isDub?: boolean;
}

export const playerStore = {
  getState: (): PlayerState => storage.get('player_state', {}),
  setState: (state: Partial<PlayerState>) => {
    const current = playerStore.getState();
    storage.set('player_state', { ...current, ...state });
  },
  saveContinueWatching(animeId: number, episode: number, progress: number) {
    const history = storage.get<any[]>('continue_watching', []);
    const updated = history.filter((h: any) => h.malId !== animeId);
    updated.unshift({ malId: animeId, episode, progress, lastWatched: new Date().toISOString() });
    storage.set('continue_watching', updated.slice(0, 20));
  },
};
