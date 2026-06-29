import type { Reel } from '@/types/reels';

export function ReelCard({ reel }: { reel: Reel }) {
  return (
    <div className="relative h-full w-full bg-black flex items-center justify-center">
      <img src={reel.thumbnail} alt="" className="max-h-full max-w-full object-contain" />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
        <div className="font-semibold text-2xl text-white">{reel.animeTitle}</div>
        {reel.sceneTitle && <div className="text-[#a855f7]">{reel.sceneTitle}</div>}
        {reel.recommendationReason && (
          <div className="mt-2 text-sm text-white/70">{reel.recommendationReason}</div>
        )}
        <div className="mt-4 flex items-center gap-4 text-sm">
          <span>❤️ {reel.likes}</span>
          <span>👁 {reel.views}</span>
          {reel.hasSpoilers && <span className="text-amber-400">⚠ Spoilers</span>}
        </div>
      </div>
    </div>
  );
}
