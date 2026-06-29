import { motion } from 'framer-motion'
import type { Anime } from '@/types/domain'

interface AnimeHeroProps {
  anime: Anime
}

export function AnimeHero({ anime }: AnimeHeroProps) {
  return (
    <div className="relative h-[70vh] w-full overflow-hidden">
      <img
        src={anime.images.jpg.largeImageUrl || anime.images.jpg.imageUrl}
        alt={anime.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071120] via-[#071120]/95 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071120] via-[#071120]/70 to-transparent" />

      <div className="relative z-10 container flex h-full items-end pb-16">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {anime.genres?.slice(0, 4).map((g, i) => (
              <span key={i} className="rounded-full border border-white/30 px-4 py-1 text-sm tracking-widest text-white/90">
                {g.name}
              </span>
            ))}
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-6xl md:text-7xl font-bold tracking-[-0.04em] text-white mb-4"
          >
            {anime.titleEnglish || anime.title}
          </motion.h1>

          {anime.titleJapanese && (
            <p className="text-2xl text-white/70 mb-6">{anime.titleJapanese}</p>
          )}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-lg text-white/80">
            {anime.score && <span className="font-semibold text-[#a855f7]">★ {anime.score}</span>}
            {anime.rank && <span>Rank #{anime.rank}</span>}
            {anime.year && <span>{anime.year}</span>}
            {anime.episodes && <span>{anime.episodes} Episodes</span>}
            {anime.status && <span>{anime.status}</span>}
          </div>
        </div>
      </div>
    </div>
  )
}
