import type { Collection } from '@/types/social';

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <div className="glass rounded-2xl p-6 hover:border-[#7c3aed]/40 transition">
      <div className="font-semibold text-2xl mb-2">{collection.title}</div>
      <p className="text-[#94a3b8] text-sm line-clamp-2 mb-4">{collection.description}</p>
      <div className="flex items-center justify-between text-xs">
        <span>{collection.animeIds.length} anime</span>
        <span>{collection.likes} likes</span>
      </div>
      <div className="mt-3 text-xs text-[#a855f7]">{collection.tags?.join(' • ')}</div>
    </div>
  );
}
