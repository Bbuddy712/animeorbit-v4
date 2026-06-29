import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSearch: (query: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, onSearch, placeholder = 'Search...' }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Focus shortcut '/'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        onChange('')
        inputRef.current?.blur()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onChange])

  return (
    <div className="relative">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0d1526] px-5 py-3.5 focus-within:border-[#7c3aed]/50">
        <Search className="h-5 w-5 text-[#94a3b8]" />
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSearch(value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-lg outline-none placeholder:text-[#94a3b8]/60"
        />
        {value && (
          <button onClick={() => { onChange(''); onSearch('') }} className="text-[#94a3b8] hover:text-white">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  )
}
