import type { Review } from '@/types/social';

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-full bg-[#7c3aed]/20" />
        <div>
          <div className="font-semibold">{review.user?.username}</div>
          <div className="text-xs text-[#94a3b8]">{new Date(review.createdAt).toLocaleDateString()}</div>
        </div>
        <div className="ml-auto text-2xl font-bold text-[#a855f7]">{review.rating}</div>
      </div>
      {review.title && <div className="font-semibold mb-2">{review.title}</div>}
      <p className="text-[#e2e8f0] leading-relaxed">{review.body}</p>
      {review.hasSpoilers && <div className="mt-3 text-xs text-amber-400">⚠ Contains spoilers</div>}
      <div className="mt-4 flex items-center gap-4 text-sm text-[#94a3b8]">
        <button>Helpful ({review.helpfulVotes})</button>
        {review.isPinned && <span>Pinned</span>}
      </div>
    </div>
  );
}
