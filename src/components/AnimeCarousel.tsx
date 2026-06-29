import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimeCard } from './AnimeCard'
import type { Anime } from '@/types/domain'

interface AnimeCarouselProps {
  title?: string
  animes: Anime[]
  isLoading?: boolean
}

export function AnimeCarousel({ title, animes, isLoading }: AnimeCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollRef.current
    if (!container) return
    const scrollAmount = container.clientWidth * 0.8
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  if (isLoading) {
    return (
      <div className="py-8">
        {title && <div className="mb-6 h-8 w-48 animate-pulse rounded bg-white/10" />}
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[2/3] w-[160px] flex-shrink-0 animate-shimmer rounded-2xl bg-white/5" />
          ))}
        </div>
      </div>
    )
  }

  if (!animes?.length) return null

  return (
    <div className="py-8">
      {title && (
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white">{title}</h2>
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll('left')} className="rounded-full border border-white/20 p-3 text-white/70 hover:bg-white/5 hover:text-white" aria-label={`Previous ${title}`}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scroll('right')} className="rounded-full border border-white/20 p-3 text-white/70 hover:bg-white/5 hover:text-white" aria-label={`Next ${title}`}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory">
        {animes.map((anime, index) => (
          <div key={anime.malId} className="w-[160px] flex-shrink-0 snap-start md:w-[180px]">
            <AnimeCard anime={anime} index={index} />
          </div>
        ))}
      </div>
    </div>
  )
}

