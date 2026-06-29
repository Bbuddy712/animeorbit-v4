import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { User, Edit3, Clock, Star, Heart, Bookmark, Award, Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { AnimeCard } from '@/components/AnimeCard'

export const Route = createFileRoute('/profile')({
  component: ProfilePage,
})

function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'favorites' | 'settings'>('overview')

  const user = {
    username: 'AnimeFan92',
    displayName: 'Alex Rivera',
    bio: 'Passionate about anime since 2012. Love psychological thrillers and epic shonen.',
    joined: 'March 2022',
    avatar: 'https://picsum.photos/id/1005/200/200',
  }

  const stats = [
    { label: 'Anime Watched', value: '247', icon: Star },
    { label: 'Episodes Watched', value: '3,842', icon: Play },
    { label: 'Favorites', value: '64', icon: Heart },
    { label: 'Watchlist', value: '38', icon: Bookmark },
    { label: 'Collections', value: '12', icon: Award },
    { label: 'Reviews', value: '29', icon: Star },
  ]

  const continueWatching = Array.from({ length: 4 }, (_, i) => ({
    malId: 100 + i,
    title: `Continuing Anime ${i + 1}`,
    score: 8.7,
    episodes: 24,
    images: { jpg: { imageUrl: 'https://picsum.photos/id/1015/300/400' } },
  }))

  const favorites = Array.from({ length: 6 }, (_, i) => ({
    malId: 200 + i,
    title: `Favorite Anime ${i + 1}`,
    score: 9.1 - i * 0.1,
    episodes: 12 + i,
    images: { jpg: { imageUrl: 'https://picsum.photos/id/1005/300/400' } },
  }))

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] pt-20">
      {/* Premium Profile Hero */}
      <div className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#7C3AED]/10 via-transparent to-transparent" />
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-8">
            <div className="relative">
              <div className="w-36 h-36 rounded-3xl overflow-hidden ring-4 ring-white/10">
                <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#7C3AED] p-2 rounded-2xl">
                <Edit3 className="w-5 h-5 text-white" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-h1 tracking-tighter">{user.displayName}</h1>
                <Badge className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-1">Pro Member</Badge>
              </div>
              <p className="text-xl text-white/70">@{user.username}</p>
              <p className="mt-4 max-w-2xl text-white/70">{user.bio}</p>

              <div className="flex items-center gap-6 mt-6 text-sm text-white/60">
                <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> Joined {user.joined}</div>
                <div>Level 42 • 184,920 XP</div>
              </div>
            </div>

            <Button className="btn btn-primary px-8">Edit Profile</Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="glass-card text-center">
                <div className="flex justify-center mb-3"><Icon className="w-8 h-8 text-[#7C3AED]" /></div>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/60 mt-1">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Continue Watching */}
      <div className="container mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-h2">Continue Watching</h2>
          <Button variant="ghost" className="text-[#7C3AED]">View All</Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {continueWatching.map((anime, i) => (
            <div key={i} className="group relative">
              <AnimeCard anime={anime as any} index={i} />
              <div className="mt-3">
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-1.5 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] w-[68%]" />
                </div>
                <div className="flex justify-between text-xs text-white/50 mt-1.5">
                  <span>Episode 14 / 24</span>
                  <span>68%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Favorites */}
      <div className="container mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-h2">Favorites</h2>
          <Button variant="ghost" className="text-[#7C3AED]">View All</Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {favorites.map((anime, i) => <AnimeCard key={i} anime={anime as any} index={i} />)}
        </div>
      </div>

      {/* Quick Settings */}
      <div className="container mx-auto px-6 pb-20">
        <h2 className="text-h2 mb-6">Quick Settings</h2>
        <div className="glass-card max-w-2xl">
          <div className="divide-y divide-white/10">
            {['Notifications', 'Autoplay Next Episode', 'NSFW Content', 'Dark Mode', 'Data Saver'].map((setting, i) => (
              <div key={i} className="flex items-center justify-between py-4 px-2">
                <span>{setting}</span>
                <div className="w-11 h-6 bg-white/20 rounded-full relative">
                  <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

