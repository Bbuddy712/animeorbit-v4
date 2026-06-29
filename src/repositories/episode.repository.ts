import type { Episode } from '@/types/provider';

export const episodeRepository = {
  async getEpisodes(malId: number): Promise<Episode[]> {
    // Will be implemented with real provider in future
    return [];
  },
};
