import { createFileRoute } from '@tanstack/react-router'
import { useTrending, useTopRated, useSeasonNow } from '@/hooks/use-anime'
import { HeroBanner } from '@/components/HeroBanner'
import { AnimeCarousel } from '@/components/AnimeCarousel'
import { AnimeCard } from '@/components/AnimeCard'
import { GenreCard } from '@/components/GenreCard'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { storage } from '@/utils/storage'
import type { Anime } from '@/types/domain'
import { Flame, Star, Calendar, Award, TrendingUp, Clock, Sparkles } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const trendingQuery = useTrending(12)
  const topRatedQuery = useTopRated(12, { enabled: trendingQuery.isSuccess || trendingQuery.isError || !!trendingQuery.data })
  const seasonQuery = useSeasonNow(12, { enabled: topRatedQuery.isSuccess || topRatedQuery.isError || !!topRatedQuery.data })

  const { data: trending = [], isLoading: trendingLoading } = trendingQuery
  const { data: topRated = [], isLoading: topLoading } = topRatedQuery
  const { data: season = [], isLoading: seasonLoading } = seasonQuery

  const featuredAnimes = trending.length > 0 ? trending : topRated.length > 0 ? topRated : season.length > 0 ? season : []
  const continueWatching = storage.get<Anime[]>('continue_watching', []).slice(0, 6)

  const popularGenres = [
    { name: 'Action', icon: <Flame className="w-5 h-5" /> },
    { name: 'Romance', icon: <Sparkles className="w-5 h-5" /> },
    { name: 'Fantasy', icon: <Star className="w-5 h-5" /> },
    { name: 'Sci-Fi', icon: <Award className="w-5 h-5" /> },
  ]

  return (
    <div className="min-h-screen bg-[#070B14] text-white">
      {/* Hero Banner */}
      <HeroBanner animes={featuredAnimes.slice(0, 5)} />

      {/* Main Content */}
      <div className="space-y-12 pb-20">
        {/* Trending Now */}
        <section>
          <div className="container mx-auto px-6">
            <SectionHeader 
              title="Trending Now" 
              subtitle="What everyone is watching right now" 
              icon={<TrendingUp className="w-5 h-5" />} 
            />
            <AnimeCarousel animes={trending} isLoading={trendingLoading} />
          </div>
        </section>

        {/* Popular This Season */}
        <section className="bg-[#0A0F1C]">
          <div className="container mx-auto px-6 py-12">
            <SectionHeader 
              title="Popular This Season" 
              subtitle="Currently airing and highly rated" 
              icon={<Calendar className="w-5 h-5" />} 
            />
            <AnimeCarousel animes={season} isLoading={seasonLoading} />
          </div>
        </section>

        {/* Top Rated */}
        <section>
          <div className="container mx-auto px-6">
            <SectionHeader 
              title="Top Rated of All Time" 
              subtitle="The highest rated anime ever" 
              icon={<Star className="w-5 h-5 fill-current text-[#FACC15]" />} 
            />
            <AnimeCarousel animes={topRated} isLoading={topLoading} />
          </div>
        </section>

        {/* Continue Watching */}
        {continueWatching.length > 0 && (
          <section className="bg-[#0A0F1C]">
            <div className="container mx-auto px-6 py-12">
              <SectionHeader title="Continue Watching" icon={<Clock className="w-5 h-5" />} />
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
                {continueWatching.map((anime, i) => (
                  <AnimeCard key={i} anime={anime} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Explore by Genre */}
        <section>
          <div className="container mx-auto px-6">
            <SectionHeader title="Explore by Genre" icon={<Sparkles className="w-5 h-5" />} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {popularGenres.map((genre, i) => (
                <GenreCard key={i} name={genre.name} count={Math.floor(Math.random() * 80) + 30} icon={genre.icon} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Studios */}
        <section className="bg-[#0A0F1C]">
          <div className="container mx-auto px-6 py-12">
            <SectionHeader title="Featured Studios" icon={<Award className="w-5 h-5" />} />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {['MAPPA', 'Kyoto Animation', 'Ufotable', 'Bones', 'Madhouse'].map((studio, i) => (
                <div 
                  key={i} 
                  className="glass-card p-6 text-center hover:border-[#7C3AED]/50 transition-all group cursor-pointer"
                >
                  <div className="text-2xl font-bold text-white group-hover:text-[#7C3AED] transition-colors">{studio}</div>
                  <div className="mt-2 text-sm text-white/60">Studio</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

