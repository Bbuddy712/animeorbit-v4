export function sanitizeInput(input: string): string {
  return input.replace(/[<>]/g, '')
}

export function isSafeUrl(url: string): boolean {
  try {
    const parsed = new URL(url, window.location.origin)
    return ['http:', 'https:'].includes(parsed.protocol)
  } catch {
    return false
  }
}

export function getCSPMeta() {
  return {
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' https: data:; connect-src 'self' https:;",
  }
}

export const secureStorage = {
  set: (key: string, value: string) => {
    try {
      localStorage.setItem(key, btoa(value))
    } catch {}
  },
  get: (key: string) => {
    try {
      const item = localStorage.getItem(key)
      return item ? atob(item) : null
    } catch {
      return null
    }
  },
}
