export const isBrowser = typeof window !== 'undefined'

export function copyToClipboard(text: string): Promise<void> {
  if (!isBrowser) return Promise.resolve()
  return navigator.clipboard.writeText(text)
}

export function getScrollPosition() {
  return isBrowser ? window.scrollY : 0
}
