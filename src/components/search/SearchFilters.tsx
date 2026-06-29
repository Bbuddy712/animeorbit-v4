interface SearchFiltersProps {
  currentFilters: any
  onChange: (filters: any) => void
}

export function SearchFilters({ currentFilters, onChange }: SearchFiltersProps) {
  const genres = ['Action', 'Romance', 'Fantasy', 'Sci-Fi', 'Comedy']
  const sorts = ['popularity', 'rating', 'newest', 'oldest']

  return (
    <div className="glass rounded-2xl p-6 space-y-6">
      <div>
        <div className="text-sm font-medium mb-3 text-[#94a3b8]">Sort by</div>
        <div className="flex flex-wrap gap-2">
          {sorts.map((s) => (
            <button
              key={s}
              onClick={() => onChange({ sort: s })}
              className={`rounded-full px-4 py-1.5 text-sm transition ${currentFilters.sort === s ? 'bg-[#7c3aed] text-white' : 'bg-white/5 hover:bg-white/10'}`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-medium mb-3 text-[#94a3b8]">Genres</div>
        <div className="flex flex-wrap gap-2">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => onChange({ genre: currentFilters.genre === g ? undefined : g })}
              className={`rounded-full px-4 py-1 text-sm transition ${currentFilters.genre === g ? 'bg-[#7c3aed] text-white' : 'bg-white/5 hover:bg-white/10'}`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
