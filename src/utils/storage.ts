import { secureStorage } from '@/lib/security'

export const storage = {
  get: <T>(key: string, fallback: T): T => {
    try {
      const item = secureStorage.get(key)
      return item ? JSON.parse(item) : fallback
    } catch {
      return fallback
    }
  },
  set: <T>(key: string, value: T) => {
    try {
      secureStorage.set(key, JSON.stringify(value))
    } catch {}
  },
  remove: (key: string) => {
    try { localStorage.removeItem(key) } catch {}
  },
}
