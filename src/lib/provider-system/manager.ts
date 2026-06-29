import { ProviderRegistry } from './registry';
import type { ProviderId, ProviderInterface } from '@/types/provider';

import { logger } from '../logger';

export class ProviderManager {
  private providers = new Map<ProviderId, ProviderInterface>();

  register(provider: ProviderInterface) {
    this.providers.set(provider.id, provider);
  }

  async getBestProvider(malId: number, options: { dub?: boolean } = {}) {
    const active = ProviderRegistry.getActive().sort((a, b) => a.priority - b.priority);
    for (const config of active) {
      const provider = this.providers.get(config.id);
      if (!provider) continue;
      try {
        const health = await provider.healthCheck();
        if (health === 'healthy' || health === 'slow') {
          return provider;
        }
      } catch (e) {
        logger.warn(`Provider ${config.id} health check failed`, e);
        ProviderRegistry.updateStatus(config.id, 'offline');
      }
    }
    throw new Error('No healthy providers available');
  }

  async getStreamingSourcesWithFallback(malId: number, episode: number, options = {}) {
    try {
      const provider = await this.getBestProvider(malId, options);
      return await provider.getStreamingSources(malId, episode, options);
    } catch (error) {
      logger.error('All providers failed for streaming sources', error);
      throw error;
    }
  }
}
