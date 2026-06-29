import { twMerge } from 'tailwind-merge'

type ClassValue = string | number | false | null | undefined | Record<string, boolean | undefined | null>

export function cn(...inputs: ClassValue[]) {
  const classes = inputs.flatMap((input) => {
    if (!input) return []
    if (typeof input === 'string' || typeof input === 'number') return [String(input)]
    return Object.entries(input)
      .filter(([, value]) => Boolean(value))
      .map(([key]) => key)
  })

  return twMerge(classes.join(' '))
}

