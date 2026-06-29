import { jikanRequest } from '@/lib/jikan/jikan-client'
import { transformAnime, transformSearchResponse } from '@/lib/jikan/transformers'
import type { Anime, SearchResult, Pagination } from '@/types/domain'

// Repository hides Jikan implementation details
export const animeRepository = {
  async getById(malId: number): Promise<Anime> {
    const raw = await jikanRequest(`/anime/${malId}/full`)
    return transformAnime(raw.data)
  },

  async getTrending(limit = 25): Promise<Anime[]> {
    try {
      const raw = await jikanRequest(`/top/anime?filter=airing&limit=${limit}`)
      return (raw.data || []).map(transformAnime)
    } catch (error: any) {
      // Gracefully handle rate limiting and network errors for Trending
      // This allows the homepage fallback (Top Rated / Season) to kick in
      console.warn('[Trending] Failed to fetch airing anime:', error?.message || error)
      return []
    }
  },

  async getTopRated(limit = 25): Promise<Anime[]> {
    const raw = await jikanRequest(`/top/anime?limit=${limit}`)
    return (raw.data || []).map(transformAnime)
  },

  async search(query: string, page = 1, limit = 25): Promise<SearchResult> {
    const raw = await jikanRequest(`/anime?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`)
    return transformSearchResponse(raw)
  },

  async getSeasonNow(limit = 25): Promise<Anime[]> {
    const raw = await jikanRequest(`/seasons/now?limit=${limit}`)
    return (raw.data || []).map(transformAnime)
  },

  // Additional methods (schedule, genres, studios, characters, recommendations) follow same pattern
  async getSchedule(day?: string): Promise<any> {
    const endpoint = day ? `/schedules/${day}` : '/schedules'
    return jikanRequest(endpoint)
  },
}
