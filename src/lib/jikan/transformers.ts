import type { Anime, Genre, Studio } from '@/types/domain'

// Normalize Jikan response to clean domain model
export function transformAnime(raw: any): Anime {
  return {
    malId: raw.mal_id,
    title: raw.title || raw.title_english || 'Unknown Title',
    titleEnglish: raw.title_english,
    titleJapanese: raw.title_japanese,
    images: {
      jpg: {
        imageUrl: raw.images?.jpg?.image_url || '',
        smallImageUrl: raw.images?.jpg?.small_image_url,
        largeImageUrl: raw.images?.jpg?.large_image_url,
      },
      webp: raw.images?.webp ? { imageUrl: raw.images.webp.image_url } : undefined,
    },
    synopsis: raw.synopsis,
    score: raw.score,
    scoredBy: raw.scored_by,
    rank: raw.rank,
    popularity: raw.popularity,
    members: raw.members,
    favorites: raw.favorites,
    type: raw.type,
    source: raw.source,
    episodes: raw.episodes,
    status: raw.status,
    airing: raw.airing,
    aired: raw.aired,
    duration: raw.duration,
    rating: raw.rating,
    genres: (raw.genres || []).map((g: any): Genre => ({ malId: g.mal_id, name: g.name })),
    studios: (raw.studios || []).map((s: any): Studio => ({ malId: s.mal_id, name: s.name })),
    season: raw.season,
    year: raw.year,
    trailer: raw.trailer,
    url: raw.url || `https://myanimelist.net/anime/${raw.mal_id}`,
  }
}

export function transformSearchResponse(raw: any) {
  return {
    data: (raw.data || []).map(transformAnime),
    pagination: raw.pagination || { lastVisiblePage: 1, hasNextPage: false, currentPage: 1, items: { count: 0, total: 0, perPage: 25 } },
  }
}
