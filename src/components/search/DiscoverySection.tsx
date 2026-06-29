import { useTrending, useSeasonNow } from '@/hooks/use-anime'
import { AnimeCarousel } from '@/components/AnimeCarousel'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function DiscoverySection() {
  const { data: trending } = useTrending(12)
  const { data: season } = useSeasonNow(12)

  return (
    <div className="space-y-12">
      <div>
        <SectionHeader title="Trending Searches" />
        <div className="flex flex-wrap gap-3">
          {['Solo Leveling', 'Jujutsu Kaisen', 'Frieren', 'One Piece'].map((s, i) => (
            <div key={i} className="rounded-full border border-white/20 px-5 py-2 text-sm hover:bg-white/5 cursor-pointer">{s}</div>
          ))}
        </div>
      </div>

      <AnimeCarousel title="Hidden Gems" animes={trending?.slice(4, 10) || []} />
      <AnimeCarousel title="This Season's Picks" animes={season?.slice(0, 8) || []} />
    </div>
  )
}
