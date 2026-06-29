export interface Anime {
  malId: number
  title: string
  titleEnglish?: string
  titleJapanese?: string
  images: {
    jpg: { imageUrl: string; smallImageUrl?: string; largeImageUrl?: string }
    webp?: { imageUrl: string }
  }
  synopsis?: string
  score?: number
  scoredBy?: number
  rank?: number
  popularity?: number
  members?: number
  favorites?: number
  type?: string
  source?: string
  episodes?: number
  status?: string
  airing?: boolean
  aired?: { from?: string; to?: string; string?: string }
  duration?: string
  rating?: string
  genres: Genre[]
  studios: Studio[]
  producers?: Producer[]
  licensors?: any[]
  season?: string
  year?: number
  broadcast?: { day?: string; time?: string; timezone?: string; string?: string }
  trailer?: Trailer
  url: string
}

export interface Genre {
  malId: number
  name: string
  type?: string
  url?: string
}

export interface Studio {
  malId: number
  name: string
  type?: string
  url?: string
}

export interface Producer {
  malId: number
  name: string
}

export interface Trailer {
  youtubeId?: string
  url?: string
  embedUrl?: string
  images?: any
}

export interface Character {
  malId: number
  name: string
  images: { jpg: { imageUrl: string } }
  role: string
  voiceActors?: VoiceActor[]
}

export interface VoiceActor {
  malId: number
  name: string
  language: string
  images: { jpg: { imageUrl: string } }
}

export interface Episode {
  malId: number
  title: string
  aired?: string
  filler: boolean
  recap: boolean
  score?: number
}

export interface Season {
  year: number
  season: 'winter' | 'spring' | 'summer' | 'fall'
}

export interface SearchResult {
  data: Anime[]
  pagination: Pagination
}

export interface Pagination {
  lastVisiblePage: number
  hasNextPage: boolean
  currentPage: number
  items: { count: number; total: number; perPage: number }
}

export interface Recommendation {
  entry: Anime
  votes: number
}

export interface Schedule {
  day: string
  anime: Anime[]
}

export interface StreamingProvider {
  name: string
  url: string
  available: boolean
  hasDub?: boolean
  hasSub?: boolean
  quality?: string
}

export interface UserPreferences {
  favoriteGenres: number[]
  preferredProviders: string[]
  // Future fields
}

export interface ContinueWatching {
  malId: number
  progress: number
  lastWatched: string
}

export interface WatchHistory {
  malId: number
  watchedEpisodes: number[]
  lastWatchedAt: string
}

export interface WatchProgress {
  malId: number
  episode: number
  progress: number // 0-1
}

export interface Rating {
  malId: number
  score: number
  review?: string
}

export interface Collection {
  id: string
  name: string
  animeIds: number[]
  description?: string
}
