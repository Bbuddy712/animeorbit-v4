import type { ProviderStatus } from '@/types/provider';

export async function checkProviderHealth(providerId: string): Promise<ProviderStatus> {
  // Placeholder - real implementation will ping provider domains
  return 'healthy';
}
