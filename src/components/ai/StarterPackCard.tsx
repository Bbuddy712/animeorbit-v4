import type { StarterPack } from '@/types/ai';

export function StarterPackCard({ pack }: { pack: StarterPack }) {
  return (
    <div className="glass rounded-2xl p-6 hover:border-[#7c3aed]/40 transition">
      <div className="font-semibold text-2xl mb-2">{pack.title}</div>
      <div className="text-[#94a3b8] text-sm mb-4 line-clamp-2">{pack.description}</div>
      <div className="flex items-center justify-between text-xs">
        <span className="px-3 py-1 rounded-full bg-white/10">{pack.difficulty}</span>
        <span>{pack.estimatedHours}h watch time</span>
      </div>
      <div className="mt-4 text-xs text-[#a855f7]">{pack.tags.join(' • ')}</div>
    </div>
  );
}
