import type { Reel } from '@/types/reels';

export function ReelOverlay({ reel }: { reel: Reel }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90">
      <div className="text-white font-semibold text-2xl">{reel.animeTitle}</div>
      {reel.recommendationReason && <div className="text-sm text-[#a855f7] mt-1">{reel.recommendationReason}</div>}
    </div>
  );
}
