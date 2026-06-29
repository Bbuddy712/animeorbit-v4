type LogLevel = 'debug' | 'info' | 'warn' | 'error'

const isDev = import.meta.env.DEV

export const logger = {
  debug: (...args: any[]) => {
    if (isDev) console.debug('[AnimeOrbit]', ...args)
  },
  info: (...args: any[]) => {
    if (isDev) console.info('[AnimeOrbit]', ...args)
  },
  warn: (...args: any[]) => console.warn('[AnimeOrbit]', ...args),
  error: (...args: any[]) => console.error('[AnimeOrbit]', ...args),
  // Production-safe method for critical errors
  critical: (message: string, error?: Error) => {
    console.error('[AnimeOrbit Critical]', message, error)
    // Future: send to error tracking service
  },
}
