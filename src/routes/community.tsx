import { createFileRoute } from '@tanstack/react-router'
import { Users, MessageCircle, TrendingUp, Award } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export const Route = createFileRoute('/community')({
  component: CommunityPage,
})

function CommunityPage() {
  const trendingDiscussions = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    title: `Is ${['Solo Leveling', 'Jujutsu Kaisen', 'Demon Slayer', 'Attack on Titan', 'One Piece'][i]} overrated?`,
    author: ['ShadowHunter', 'OtakuQueen', 'AnimeCritic42'][i % 3],
    replies: 124 + i * 17,
    lastActive: `${i + 1}h ago`,
  }))

  const topReviewers = Array.from({ length: 4 }, (_, i) => ({
    name: ['Alex Rivera', 'Mia Chen', 'Jordan Lee', 'Sam Patel'][i],
    reviews: 89 + i * 12,
    avatar: `https://picsum.photos/id/${1005 + i}/64/64`,
  }))

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] pt-20">
      <div className="border-b border-white/10 bg-[#070B14]/90 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899]">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-h1 tracking-tighter">Community</h1>
            </div>
            <p className="text-xl text-white/70">Connect with fellow anime fans. Share reviews, discuss episodes, and build collections.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-h2 flex items-center gap-3"><TrendingUp className="w-6 h-6 text-[#7C3AED]" /> Trending Discussions</h2>
              <Button variant="outline" className="btn btn-outline">Start Discussion</Button>
            </div>

            <div className="space-y-4">
              {trendingDiscussions.map((discussion) => (
                <div key={discussion.id} className="glass-card hover:border-[#7C3AED]/40 transition-all cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{discussion.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-white/60">
                        <span>by {discussion.author}</span>
                        <span>{discussion.replies} replies</span>
                        <span>{discussion.lastActive}</span>
                      </div>
                    </div>
                    <MessageCircle className="w-5 h-5 text-white/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-[#FACC15]" /> Top Reviewers</h3>
              <div className="space-y-3">
                {topReviewers.map((reviewer, i) => (
                  <div key={i} className="glass-card flex items-center gap-4 py-3">
                    <img src={reviewer.avatar} alt={reviewer.name} className="w-12 h-12 rounded-2xl" />
                    <div>
                      <div className="font-medium">{reviewer.name}</div>
                      <div className="text-sm text-white/60">{reviewer.reviews} reviews</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card">
              <h3 className="font-semibold mb-4">Community Stats</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div><div className="text-2xl font-bold">184k</div><div className="text-sm text-white/60">Members</div></div>
                <div><div className="text-2xl font-bold">92k</div><div className="text-sm text-white/60">Reviews</div></div>
                <div><div className="text-2xl font-bold">41k</div><div className="text-sm text-white/60">Collections</div></div>
                <div><div className="text-2xl font-bold">12k</div><div className="text-sm text-white/60">Discussions</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

