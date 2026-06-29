import { createStart, createMiddleware } from '@tanstack/react-start'

// Minimal error middleware for production scaffold
const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next()
  } catch (error) {
    console.error('Server error:', error)
    // In production this would render a branded error page
    throw error
  }
})

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware],
  functionMiddleware: [],
}))
