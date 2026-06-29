import { createFileRoute } from '@tanstack/react-router'
import { Star, ThumbsUp, MessageCircle } from 'lucide-react'

export const Route = createFileRoute('/reviews')({
  component: ReviewsPage,
})

function ReviewsPage() {
  const reviews = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    anime: ['Solo Leveling', 'Jujutsu Kaisen', 'Frieren', 'Dandadan', 'Kaiju No. 8', 'Wind Breaker'][i],
    user: ['ShadowHunter', 'OtakuQueen', 'Critic42', 'AnimeLover99'][i % 4],
    rating: 9 - (i % 3),
    title: ['Masterpiece', 'Incredible', 'Overhyped', 'Hidden Gem', 'Must Watch', 'Disappointing'][i],
    content: 'This anime completely changed how I view the genre. The animation, story, and characters are all top tier.',
    likes: 124 + i * 17,
    comments: 18 + i * 4,
    date: `${i + 1}d ago`,
  }))

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] pt-20">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-h1 tracking-tighter mb-2">Reviews</h1>
        <p className="text-white/70 mb-10">Honest opinions from the community</p>

        <div className="space-y-6">
          {reviews.map((review, i) => (
            <div key={i} className="glass-card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="font-bold text-lg">{review.title} — {review.anime}</div>
                  <div className="text-sm text-white/60">by {review.user} • {review.date}</div>
                </div>
                <div className="flex items-center gap-1 bg-black/40 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-[#FACC15] fill-current" />
                  <span className="font-mono font-bold">{review.rating}</span>
                </div>
              </div>

              <p className="text-white/80 leading-relaxed mb-4">{review.content}</p>

              <div className="flex items-center gap-6 text-sm text-white/60">
                <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <ThumbsUp className="w-4 h-4" /> {review.likes}
                </button>
                <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <MessageCircle className="w-4 h-4" /> {review.comments}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

