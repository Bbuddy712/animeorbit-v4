import { ProviderManager } from '@/lib/provider-system/manager';

const manager = new ProviderManager();

export const streamingRepository = {
  async getSources(malId: number, episode: number, options = {}) {
    return manager.getStreamingSourcesWithFallback(malId, episode, options);
  },
};
