import { ApiClient } from '../api/api-client'
import { ApiError, RateLimitError } from '../errors/api-error'
import { logger } from '../logger'

// Production Jikan client with rate limiting and retry
const JIKAN_BASE = 'https://api.jikan.moe/v4'
const RATE_LIMIT_MS = 1000 // Increased to reduce 429 errors on parallel queries

let lastRequestTime = 0
let rateLimitQueue = Promise.resolve()

async function rateLimit() {
  const queuedRequest = rateLimitQueue.then(async () => {
    const now = Date.now()
    const wait = RATE_LIMIT_MS - (now - lastRequestTime)
    if (wait > 0) await new Promise(r => setTimeout(r, wait))
    lastRequestTime = Date.now()
  })

  rateLimitQueue = queuedRequest.catch(() => undefined)
  await queuedRequest
}

export const jikanClient = new ApiClient(JIKAN_BASE)

// Wrapper with rate limiting + retry
export async function jikanRequest<T>(endpoint: string, options?: any): Promise<T> {
  await rateLimit()

  let attempt = 0
  const maxAttempts = 3

  while (attempt < maxAttempts) {
    try {
      return await jikanClient.get<T>(endpoint, options)
    } catch (error: any) {
      attempt++
      if ((error instanceof RateLimitError || error.status >= 500) && attempt < maxAttempts) {
        const delay = Math.min(1000 * Math.pow(2, attempt), 8000)
        logger.warn(`Jikan retry attempt ${attempt} after ${delay}ms`)
        await new Promise(r => setTimeout(r, delay))
        continue
      }
      throw error
    }
  }
  throw new ApiError(500, 'Jikan request failed after retries')
}

