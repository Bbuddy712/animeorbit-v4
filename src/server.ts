import './lib/error-capture' // placeholder for future error tracking

import { validateEnvAtStartup } from './lib/env.server' // placeholder

validateEnvAtStartup?.()

import { renderErrorPage } from './lib/error-page' // will be added if needed

// Basic server wrapper for TanStack Start
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const { default: serverEntry } = await import('@tanstack/react-start/server-entry')
      const response = await serverEntry.fetch(request, env, ctx)
      return response
    } catch (error) {
      console.error('Critical SSR error:', error)
      return new Response('Internal Server Error', { status: 500 })
    }
  },
}
