import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { useSearch as useAnimeSearch } from '@/hooks/use-anime'
import { SearchBar } from '@/components/search/SearchBar'
import { SearchSuggestions } from '@/components/search/SearchSuggestions'
import { SearchFilters } from '@/components/search/SearchFilters'
import { SearchResults } from '@/components/search/SearchResults'
import { DiscoverySection } from '@/components/search/DiscoverySection'
import { useDebounce } from '@/hooks/use-debounce'
import { Filter, Search } from 'lucide-react'

export const Route = createFileRoute('/search')({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === 'string' ? search.q : '',
    genre: typeof search.genre === 'string' ? search.genre : undefined,
    year: typeof search.year === 'string' ? search.year : undefined,
    sort: typeof search.sort === 'string' ? search.sort : 'popularity',
  }),
  component: SearchPage,
})

function SearchPage() {
  const { q = '', genre, year, sort = 'popularity' } = Route.useSearch()
  const navigate = useNavigate({ from: '/search' })

  const [input, setInput] = useState(q)
  const debouncedQuery = useDebounce(input, 300)

  const { data: results, isLoading, isError } = useAnimeSearch(debouncedQuery)

  const handleSearch = (query: string) => {
    navigate({ search: { q: query, genre, year, sort } })
  }

  const handleFilterChange = (newFilters: { genre?: string; year?: string; sort?: string }) => {
    navigate({ search: { q, genre, year, sort, ...newFilters } })
  }

  return (
    <div className="min-h-screen bg-[#070B14] text-white pt-20">
      <div className="border-b border-white/10 bg-[#070B14]/90 backdrop-blur-xl sticky top-20 z-40">
        <div className="container mx-auto px-6 py-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899]">
                <Search className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-5xl font-bold tracking-tighter">Discover</h1>
            </div>

            <SearchBar
              value={input}
              onChange={setInput}
              onSearch={handleSearch}
              placeholder="Search anime, characters, or studios..."
            />
            <SearchSuggestions query={debouncedQuery} onSelect={handleSearch} />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-72 flex-shrink-0">
            <div className="glass rounded-3xl p-6 sticky top-40">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5 text-[#7C3AED]" />
                <h3 className="font-semibold text-lg">Filters</h3>
              </div>
              <SearchFilters currentFilters={{ genre, year, sort }} onChange={handleFilterChange} />
            </div>
          </div>

          <div className="flex-1">
            {debouncedQuery ? (
              <SearchResults
                results={results?.data || []}
                isLoading={isLoading}
                isError={isError}
                query={debouncedQuery}
              />
            ) : (
              <DiscoverySection />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
