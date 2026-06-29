import { AnimeCard } from '@/components/AnimeCard'
import type { Anime } from '@/types/domain'

interface SearchResultsProps {
  results: Anime[]
  isLoading: boolean
  isError: boolean
  query: string
}

export function SearchResults({ results, isLoading, isError, query }: SearchResultsProps) {
  if (isLoading) {
    return <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">{Array.from({ length: 10 }).map((_, i) => <div key={i} className="aspect-[2/3] animate-shimmer rounded-2xl bg-white/5" />)}</div>
  }

  if (isError) return <div className="text-red-400">Error loading results.</div>
  if (results.length === 0) return <div className="text-[#94a3b8]">No results for "{query}"</div>

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {results.map((anime, i) => <AnimeCard key={anime.malId} anime={anime} index={i} />)}
    </div>
  )
}
