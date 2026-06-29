import { useState } from 'react'

interface ExpandableTextProps {
  text: string
  maxLength?: number
}

export function ExpandableText({ text, maxLength = 320 }: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false)
  const isLong = text.length > maxLength

  return (
    <div className="text-lg leading-relaxed text-[#e2e8f0]">
      {expanded || !isLong ? text : `${text.slice(0, maxLength)}...`}
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="ml-2 text-[#a855f7] hover:underline font-medium"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  )
}
