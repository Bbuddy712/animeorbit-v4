import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { animeRepository } from '@/repositories/anime.repository'
import { RateLimitError, NetworkError, ApiError } from '@/lib/errors/api-error'

import type { Anime } from '@/types/domain'

// Reusable, testable hooks
export function useAnime(malId: number) {
  return useQuery<Anime>({
    queryKey: ['anime', malId],
    queryFn: () => animeRepository.getById(malId),
    enabled: !!malId,
    staleTime: 10 * 60 * 1000,
  })
}

export function useTrending(
  limit = 25,
  options?: Omit<UseQueryOptions<Anime[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Anime[]>({
    queryKey: ['trending', limit],
    queryFn: () => animeRepository.getTrending(limit),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: (failureCount, error) => {
      if (error instanceof ApiError && error.status === 404) return false
      if (error instanceof RateLimitError || error instanceof NetworkError) return failureCount < 3
      if (error instanceof ApiError && error.status >= 500) return failureCount < 2
      return false
    },
    retryDelay: (attemptIndex) => Math.min(1000 * Math.pow(2, attemptIndex), 8000),
    ...options,
  })
}

export function useTopRated(
  limit = 25,
  options?: Omit<UseQueryOptions<Anime[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Anime[]>({
    queryKey: ['top-rated', limit],
    queryFn: () => animeRepository.getTopRated(limit),
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    refetchOnWindowFocus: false,
    ...options,
  })
}

export function useSeasonNow(
  limit = 25,
  options?: Omit<UseQueryOptions<Anime[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery<Anime[]>({
    queryKey: ['season-now', limit],
    queryFn: () => animeRepository.getSeasonNow(limit),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    ...options,
  })
}

export function useSearch(query: string, page = 1) {
  return useQuery({
    queryKey: ['search', query, page],
    queryFn: () => animeRepository.search(query, page),
    enabled: query.length > 2,
    staleTime: 2 * 60 * 1000,
  })
}

// Additional hooks (useSchedule, useGenres, useStudios, useCharacters, useRecommendations) follow identical pattern
