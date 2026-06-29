export type ProviderId = 'netflix' | 'crunchyroll' | 'hianime' | 'animepahe' | 'aniwatch' | string;

export type ProviderStatus = 'healthy' | 'slow' | 'offline' | 'maintenance' | 'unknown';

export interface ProviderConfig {
  id: ProviderId;
  name: string;
  priority: number;
  capabilities: {
    hasDub: boolean;
    hasSub: boolean;
    maxQuality: '480p' | '720p' | '1080p' | '4K';
    supportsSubtitles: boolean;
    supportsMultipleAudio: boolean;
  };
  regions: string[];
  rateLimitMs?: number;
  status: ProviderStatus;
  featureFlags: Record<string, boolean>;
}

export interface StreamingSource {
  url: string;
  quality: string;
  isDub: boolean;
  language: string;
  subtitles?: { url: string; language: string; format: string }[];
  headers?: Record<string, string>;
  expiresAt?: string;
}

export interface Episode {
  id: string | number;
  number: number;
  title: string;
  aired?: string;
  filler: boolean;
  recap: boolean;
  duration?: number;
  thumbnail?: string;
}

export interface ProviderInterface {
  id: ProviderId;
  search(query: string): Promise<any[]>;
  getAnime(malId: number): Promise<any>;
  getEpisodes(malId: number): Promise<Episode[]>;
  getEpisode(malId: number, episodeNumber: number): Promise<Episode>;
  getStreamingSources(malId: number, episodeNumber: number, options?: { dub?: boolean; quality?: string }): Promise<StreamingSource[]>;
  getSubtitles(malId: number, episodeNumber: number): Promise<any[]>;
  healthCheck(): Promise<ProviderStatus>;
}
