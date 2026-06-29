import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Heart, MessageCircle, Bookmark, Share2, X, Play, Pause } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const Route = createFileRoute('/reels')({
  component: ReelsPage,
})

function ReelsPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const reels = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    anime: ['Solo Leveling', 'Jujutsu Kaisen', 'Frieren', 'Dandadan', 'Kaiju No. 8', 'Wind Breaker', 'Mashle', 'Blue Lock'][i],
    episode: `Episode ${Math.floor(Math.random() * 12) + 1}`,
    creator: ['@shadowclips', '@animemoments', '@otakuhighlights'][i % 3],
    description: 'Insane fight scene that lives rent free in my head.',
    likes: 124000 + i * 18000,
    comments: 3400 + i * 420,
  }))

  const currentReel = reels[currentIndex]

  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % reels.length)
  const goToPrev = () => setCurrentIndex((prev) => (prev - 1 + reels.length) % reels.length)

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="relative h-[100dvh] w-full flex items-center justify-center">
        <div 
          className="relative w-full max-w-[420px] aspect-[9/16] bg-zinc-950 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/30 via-black/60 to-black flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/90 flex items-center justify-center">
                {isPlaying ? <Pause className="w-10 h-10 text-black" /> : <Play className="w-10 h-10 text-black ml-1" />}
              </div>
              <p className="text-white/70 text-sm">Tap to {isPlaying ? 'pause' : 'play'}</p>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start">
            <div>
              <div className="text-sm text-white/60">{currentReel.anime} • {currentReel.episode}</div>
              <div className="font-bold text-2xl mt-1">{currentReel.creator}</div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => window.history.back()} className="text-white">
              <X className="w-6 h-6" />
            </Button>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="max-w-[85%]">
              <p className="text-white/90 text-[15px] leading-snug line-clamp-3 mb-4">{currentReel.description}</p>
              <div className="flex flex-wrap gap-2">
                {['Fight Scene', 'Animation', 'Peak Fiction'].map((tag, i) => (
                  <div key={i} className="px-3 py-1 bg-white/10 text-xs rounded-full">{tag}</div>
                ))}
              </div>
            </div>

            <div className="absolute right-6 bottom-8 flex flex-col items-center gap-6">
              <button className="flex flex-col items-center gap-1 text-sm">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center"><Heart className="w-6 h-6" /></div>
                <span className="font-mono text-xs">{(currentReel.likes / 1000).toFixed(0)}k</span>
              </button>

              <button className="flex flex-col items-center gap-1 text-sm">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center"><MessageCircle className="w-6 h-6" /></div>
                <span className="font-mono text-xs">{(currentReel.comments / 1000).toFixed(1)}k</span>
              </button>

              <button className="flex flex-col items-center gap-1 text-sm">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center"><Bookmark className="w-6 h-6" /></div>
                <span className="font-mono text-xs">Save</span>
              </button>

              <button className="flex flex-col items-center gap-1 text-sm">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center"><Share2 className="w-6 h-6" /></div>
                <span className="font-mono text-xs">Share</span>
              </button>
            </div>
          </div>
        </div>

        <button onClick={goToPrev} className="hidden md:block absolute left-8 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-4xl">↑</button>
        <button onClick={goToNext} className="hidden md:block absolute left-8 bottom-12 text-white/60 hover:text-white text-4xl">↓</button>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-black/90 border-t border-white/10 py-3 px-6 flex gap-3 overflow-x-auto">
        {reels.slice(0, 6).map((reel, i) => (
          <button key={i} onClick={() => setCurrentIndex(i)} className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-all ${currentIndex === i ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20'}`}>{reel.anime}</button>
        ))}
      </div>
    </div>
  )
}

