import type { Character } from '@/types/domain'

export function CharacterCard({ character }: { character: Character }) {
  return (
    <div className="w-40 flex-shrink-0">
      <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-[#0f172a]">
        <img src={character.images.jpg.imageUrl} alt={character.name} className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="mt-3">
        <div className="font-semibold line-clamp-2">{character.name}</div>
        <div className="text-sm text-[#94a3b8]">{character.role}</div>
      </div>
    </div>
  )
}
