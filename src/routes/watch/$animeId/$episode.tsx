import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Play, Pause, SkipBack, SkipForward, Settings, Maximize, Volume2, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export const Route = createFileRoute('/watch/$animeId/$episode')({
  component: WatchPage,
})

function WatchPage() {
  const { animeId, episode } = Route.useParams()
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedProvider, setSelectedProvider] = useState('Default')
  const [selectedQuality, setSelectedQuality] = useState('1080p')

  const providers = ['Default', 'Server 1', 'Server 2', 'Server 3']
  const qualities = ['1080p', '720p', '480p']

  const episodes = Array.from({ length: 12 }, (_, i) => ({ number: i + 1, title: `Episode ${i + 1}`, duration: '24:32' }))

  return (
    <div className="min-h-screen bg-[#070B14] text-white pt-20">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-3">
            <div className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0A0F1C] to-black">
                <div className="text-center">
                  <div 
                    onClick={() => setIsPlaying(!isPlaying)} 
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                  >
                    {isPlaying ? <Pause className="w-9 h-9" /> : <Play className="w-9 h-9 ml-1" />}
                  </div>
                  <p className="text-white/60">Click to {isPlaying ? 'pause' : 'play'} (Demo)</p>
                </div>
              </div>

              {/* Premium Glass Controls */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/95 to-transparent opacity-0 hover:opacity-100 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><SkipBack className="w-5 h-5" /></Button>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={() => setIsPlaying(!isPlaying)}>
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><SkipForward className="w-5 h-5" /></Button>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Volume2 className="w-5 h-5" /></Button>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Settings className="w-5 h-5" /></Button>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/10"><Maximize className="w-5 h-5" /></Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <Badge className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] mb-2">Episode {episode}</Badge>
                <h1 className="text-2xl font-semibold tracking-tight">Episode {episode} • Demo Title</h1>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="btn btn-outline">Previous</Button>
                <Button variant="outline" className="btn btn-outline">Next</Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Provider */}
            <div>
              <h3 className="font-semibold mb-3 text-white/80">Provider</h3>
              <div className="flex flex-wrap gap-2">
                {providers.map((provider) => (
                  <button 
                    key={provider} 
                    onClick={() => setSelectedProvider(provider)} 
                    className={`px-4 py-2 rounded-full text-sm transition-all ${selectedProvider === provider 
                      ? 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white shadow-lg' 
                      : 'bg-white/5 hover:bg-white/10 border border-white/10'}`}
                  >
                    {provider}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality */}
            <div>
              <h3 className="font-semibold mb-3 text-white/80">Quality</h3>
              <div className="flex gap-2">
                {qualities.map((quality) => (
                  <button 
                    key={quality} 
                    onClick={() => setSelectedQuality(quality)} 
                    className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all ${selectedQuality === quality 
                      ? 'bg-white text-black' 
                      : 'bg-white/5 hover:bg-white/10 border border-white/10'}`}
                  >
                    {quality}
                  </button>
                ))}
              </div>
            </div>

            {/* Episodes */}
            <div>
              <h3 className="font-semibold mb-3 text-white/80">Episodes</h3>
              <div className="max-h-[420px] overflow-y-auto pr-2 space-y-2">
                {episodes.map((ep) => (
                  <Link 
                    key={ep.number} 
                    to={`/watch/${animeId}/${ep.number}`} 
                    className={`flex items-center justify-between p-3 rounded-2xl transition-all ${Number(episode) === ep.number 
                      ? 'bg-gradient-to-r from-[#7C3AED]/20 to-[#EC4899]/20 border border-[#7C3AED]/50' 
                      : 'glass-card py-3 hover:bg-white/5'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center font-mono text-sm">{ep.number.toString().padStart(2, '0')}</div>
                      <div>
                        <div className="font-medium">{ep.title}</div>
                        <div className="text-xs text-white/50">{ep.duration}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-h2 mb-6">More Like This</h2>
          <p className="text-white/50">Recommendations will appear here.</p>
        </div>
      </div>
    </div>
  )
}
