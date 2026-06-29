import { createFileRoute, Link } from '@tanstack/react-router'
import { useAnime } from '@/hooks/use-anime'
import { useState } from 'react'
import { Play, Plus, Heart, Share2, Star, Calendar, Film, Clock } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export const Route = createFileRoute('/anime/$id')({
  component: AnimeDetailPage,
})

function AnimeDetailPage() {
  const { id } = Route.useParams()
  const { data: anime, isLoading, isError } = useAnime(Number(id))
  const [isSynopsisExpanded, setIsSynopsisExpanded] = useState(false)

  if (isLoading) {
    return <div className="min-h-screen pt-20 flex items-center justify-center text-white/60">Loading...</div>
  }

  if (isError || !anime) {
    return <div className="min-h-screen pt-20 flex items-center justify-center">Anime not found</div>
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] pt-20">
      {/* Cinematic Hero */}
      <div className="relative h-[75vh] overflow-hidden">
        <img src={anime.images.jpg.largeImageUrl || anime.images.jpg.imageUrl} alt={anime.title} className="absolute inset-0 w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-background)] via-[var(--color-background)]/95 to-[var(--color-background)]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-[var(--color-background)]/80 to-transparent" />

        <div className="relative h-full container mx-auto px-6 flex items-end pb-16">
          <div className="flex flex-col lg:flex-row gap-8 w-full">
            <div className="flex-shrink-0">
              <div className="relative w-64 aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                <img src={anime.images.jpg.imageUrl} alt={anime.title} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] border-0 px-4 py-1.5">{anime.status}</Badge>
                <div className="flex items-center gap-2 bg-black/40 backdrop-blur-xl px-4 py-1.5 rounded-full border border-white/10">
                  <Star className="w-5 h-5 text-[#FACC15] fill-current" />
                  <span className="font-mono font-bold text-lg">{anime.score?.toFixed(1) || 'N/A'}</span>
                </div>
              </div>

              <h1 className="text-h1 mb-3 tracking-tighter">{anime.titleEnglish || anime.title}</h1>
              <p className="text-white/60 text-xl mb-6 italic">{anime.titleJapanese}</p>

              <div className="flex flex-wrap gap-4 text-white/70 mb-8">
                <div className="flex items-center gap-2"><Calendar className="w-5 h-5 text-[#7C3AED]" /><span>{anime.year}</span></div>
                <div className="flex items-center gap-2"><Film className="w-5 h-5 text-[#7C3AED]" /><span>{anime.episodes} Episodes</span></div>
                <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-[#7C3AED]" /><span>{anime.duration}</span></div>
              </div>

              <div className="flex flex-wrap gap-3 mb-8">
                {anime.genres?.slice(0, 5).map((genre: string) => <Badge key={genre} variant="outline" className="border-white/20 text-white/80 px-4 py-2">{genre}</Badge>)}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="btn btn-primary px-10 text-lg rounded-2xl"><Play className="w-5 h-5 mr-2 fill-current" /> Watch Now</Button>
                <Button size="lg" variant="outline" className="btn btn-outline px-8 rounded-2xl"><Plus className="w-5 h-5 mr-2" /> My List</Button>
                <Button size="lg" variant="outline" className="btn btn-ghost px-6 rounded-2xl"><Heart className="w-5 h-5" /></Button>
                <Button size="lg" variant="outline" className="btn btn-ghost px-6 rounded-2xl"><Share2 className="w-5 h-5" /></Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 section">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-h2 mb-4">Synopsis</h2>
            <div className="text-white/80 leading-relaxed text-lg">
              {isSynopsisExpanded || (anime.synopsis?.length || 0) < 300 ? anime.synopsis : `${anime.synopsis?.slice(0, 300)}...`}
            </div>
            {(anime.synopsis?.length || 0) > 300 && (
              <button onClick={() => setIsSynopsisExpanded(!isSynopsisExpanded)} className="mt-3 text-[#7C3AED] hover:underline text-sm font-medium">
                {isSynopsisExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div className="glass-card"><div className="text-white/60 text-sm mb-1">Studio</div><div className="text-white font-semibold text-lg">{anime.studios?.[0]?.name || 'Unknown'}</div></div>
            <div className="glass-card"><div className="text-white/60 text-sm mb-1">Source</div><div className="text-white font-semibold text-lg">{anime.source || 'Unknown'}</div></div>
            <div className="glass-card"><div className="text-white/60 text-sm mb-1">Rating</div><div className="text-white font-semibold text-lg">{anime.rating || 'N/A'}</div></div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-h2 mb-8">More Like This</h2>
          <p className="text-white/50">Recommendations coming soon...</p>
        </div>
      </div>
    </div>
  )
}

