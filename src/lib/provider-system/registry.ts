import type { ProviderConfig, ProviderId } from '@/types/provider';

const providers: Map<ProviderId, ProviderConfig> = new Map([
  ['netflix', { id: 'netflix', name: 'Netflix', priority: 1, capabilities: { hasDub: true, hasSub: true, maxQuality: '1080p', supportsSubtitles: true, supportsMultipleAudio: true }, regions: ['global'], status: 'healthy', featureFlags: {} }],
  ['crunchyroll', { id: 'crunchyroll', name: 'Crunchyroll', priority: 2, capabilities: { hasDub: true, hasSub: true, maxQuality: '1080p', supportsSubtitles: true, supportsMultipleAudio: true }, regions: ['global'], status: 'healthy', featureFlags: {} }],
  ['hianime', { id: 'hianime', name: 'HiAnime', priority: 10, capabilities: { hasDub: false, hasSub: true, maxQuality: '1080p', supportsSubtitles: true, supportsMultipleAudio: false }, regions: ['global'], status: 'healthy', featureFlags: {} }],
]);

export const ProviderRegistry = {
  get(id: ProviderId) { return providers.get(id); },
  getAll() { return Array.from(providers.values()); },
  getActive() { return this.getAll().filter(p => p.status === 'healthy' || p.status === 'slow'); },
  updateStatus(id: ProviderId, status: ProviderConfig['status']) {
    const p = providers.get(id);
    if (p) p.status = status;
  },
};
