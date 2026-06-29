export function isMobile() {
  if (typeof window === 'undefined') return false
  return window.innerWidth < 768
}

export function getDeviceType() {
  if (typeof window === 'undefined') return 'desktop'
  const width = window.innerWidth
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}
