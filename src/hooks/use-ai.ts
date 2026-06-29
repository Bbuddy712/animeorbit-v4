import { useQuery } from '@tanstack/react-query';
import { aiRepository } from '@/lib/ai/ai.repository';
import type { MoodQuery } from '@/types/ai';

export function useAIRecommendations(moodQuery: MoodQuery) {
  return useQuery({
    queryKey: ['ai-recommendations', moodQuery],
    queryFn: () => aiRepository.getRecommendations(moodQuery),
    enabled: !!moodQuery.query,
    staleTime: 1000 * 60 * 30, // 30 min cache
  });
}

export function useStarterPacks() {
  return useQuery({
    queryKey: ['starter-packs'],
    queryFn: () => aiRepository.getStarterPacks(),
    staleTime: 1000 * 60 * 60,
  });
}

export function useMoodSearch(query: string) {
  return useQuery({
    queryKey: ['mood-search', query],
    queryFn: () => aiRepository.getMoodRecommendations(query),
    enabled: query.length > 5,
  });
}
