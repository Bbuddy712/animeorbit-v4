import { createFileRoute } from '@tanstack/react-router'
import { Plus, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export const Route = createFileRoute('/collections')({
  component: CollectionsPage,
})

function CollectionsPage() {
  const collections = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    title: ['Best Isekai', 'Psychological Masterpieces', 'Hidden Gems 2025', 'Top Romance', 'Dark Anime', 'Epic Shonen', 'Studio Ghibli', 'Winter 2025'][i],
    count: 12 + i * 3,
    owner: ['Alex', 'Mia', 'Jordan', 'Sam'][i % 4],
    description: 'A curated selection of must-watch anime in this genre.',
  }))

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] pt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-h1 tracking-tighter">Collections</h1>
            <p className="text-white/70 mt-2">Curated lists by the community</p>
          </div>
          <Button className="btn btn-primary"><Plus className="w-4 h-4 mr-2" /> Create Collection</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {collections.map((col, i) => (
            <div key={i} className="glass-card group hover:border-[#7C3AED]/40 transition-all">
              <div className="h-2 w-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-t-2xl -mx-6 -mt-6 mb-6" />
              <div className="font-bold text-xl mb-2 group-hover:text-[#7C3AED] transition-colors">{col.title}</div>
              <div className="text-sm text-white/60 mb-4">by {col.owner} • {col.count} anime</div>
              <p className="text-white/70 text-sm line-clamp-2">{col.description}</p>
              <div className="mt-4 flex items-center text-xs text-white/50">
                <Users className="w-4 h-4 mr-1" /> {Math.floor(Math.random() * 1200) + 300} followers
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

