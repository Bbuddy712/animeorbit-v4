import type { Reel } from '@/types/reels';

export const reelsRepository = {
  async getReels(page: number = 1, limit: number = 10): Promise<Reel[]> {
    // Placeholder - ready for real backend / Supabase
    console.log('Fetching reels page', page);
    return [];
  },
  async likeReel(reelId: string): Promise<void> {
    console.log('Liked reel', reelId);
  },
  async bookmarkReel(reelId: string): Promise<void> {
    console.log('Bookmarked reel', reelId);
  },
};
