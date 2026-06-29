import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Info, Plus } from 'lucide-react'
import type { Anime } from '@/types/domain'
import { Button } from '@/components/ui/Button'

interface HeroBannerProps {
  animes: Anime[]
  isError?: boolean
}

export function HeroBanner({ animes, isError }: HeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const current = animes[currentIndex] || animes[0]
  const showError = isError && animes.length === 0

  useEffect(() => {
    if (animes.length <= 1) return
    setCurrentIndex((prev) => Math.min(prev, animes.length - 1))
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % animes.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [animes.length])

  if (showError) {
    return (
      <div className="relative h-[85vh] w-full bg-[#071120] flex items-center justify-center">
        <div className="text-red-400">Failed to load featured content</div>
      </div>
    )
  }

  if (!current) {
    return (
      <div className="relative h-[85vh] w-full bg-[#071120] flex items-center justify-center">
        <div className="text-[#94a3b8]">Loading featured anime...</div>
      </div>
    )
  }

  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-[#071120]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.malId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={current.images.jpg.largeImageUrl || current.images.jpg.imageUrl}
            alt={current.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071120] via-[#071120]/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071120] via-[#071120]/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full items-center">
        <div className="container max-w-3xl space-y-6 pt-16">
          <div className="flex items-center gap-3">
            {current.genres?.slice(0, 3).map((g) => (
              <span key={g.malId} className="rounded-full border border-white/30 px-3 py-1 text-xs tracking-[2px] text-white/80">
                {g.name}
              </span>
            ))}
          </div>

          <h1 className="font-display text-6xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            {current.titleEnglish || current.title}
          </h1>

          <p className="max-w-xl text-xl text-white/80 line-clamp-3">
            {current.synopsis?.slice(0, 180)}...
          </p>

          <div className="flex items-center gap-4 text-sm text-white/70">
            {current.year && <span>{current.year}</span>}
            {current.episodes && <span>{current.episodes} Episodes</span>}
            {current.score && <span className="font-semibold text-[#a855f7]">★ {current.score}</span>}
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="gap-2">
              <Play className="h-5 w-5" /> Watch Now
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <Info className="h-5 w-5" /> Details
            </Button>
            <Button variant="ghost" size="lg" className="gap-2">
              <Plus className="h-5 w-5" /> My List
            </Button>
          </div>
        </div>
      </div>

      {animes.length > 1 && (
        <div className="absolute bottom-8 right-8 z-20 flex gap-2">
          {animes.slice(0, 5).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 w-8 rounded-full transition-all ${i === currentIndex ? 'bg-[#a855f7]' : 'bg-white/30'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

