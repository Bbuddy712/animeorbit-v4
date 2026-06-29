import { animeRepository } from './anime.repository'

export const searchRepository = {
  async search(query: string, filters: any = {}) {
    // Wraps Phase 5 repository with filter support (future enhancement)
    return animeRepository.search(query)
  },
}
