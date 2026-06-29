import { useEffect, useState } from 'react'

interface SearchSuggestionsProps {
  query: string
  onSelect: (query: string) => void
}

export function SearchSuggestions({ query, onSelect }: SearchSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<string[]>([])

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([])
      return
    }
    // Mock suggestions - in real impl would come from repository
    const mock = [
      `${query} anime`,
      `${query} season 2`,
      `Best ${query} anime`,
      `${query} recommendations`,
    ].slice(0, 6)
    setSuggestions(mock)
  }, [query])

  if (!query || suggestions.length === 0) return null

  return (
    <div className="mt-2 rounded-2xl border border-white/10 bg-[#0d1526] py-2 shadow-xl">
      {suggestions.map((s, i) => (
        <button
          key={i}
          onClick={() => onSelect(s)}
          className="block w-full px-5 py-2.5 text-left text-sm hover:bg-white/5"
        >
          {s}
        </button>
      ))}
    </div>
  )
}
