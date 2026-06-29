import { ApiError, NetworkError, RateLimitError } from '../errors/api-error'

interface RequestOptions {
  method?: 'GET' | 'POST'
  body?: any
  headers?: Record<string, string>
  signal?: AbortSignal
  timeout?: number
}

export class ApiClient {
  private baseUrl: string
  private defaultHeaders: Record<string, string>

  constructor(baseUrl: string, defaultHeaders: Record<string, string> = {}) {
    this.baseUrl = baseUrl.replace(/\/$/, '')
    this.defaultHeaders = defaultHeaders
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`
    const controller = new AbortController()
    const timeoutId = options.timeout ? setTimeout(() => controller.abort(), options.timeout) : null

    const signal = options.signal || controller.signal

    try {
      const response = await fetch(url, {
        method: options.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...this.defaultHeaders,
          ...options.headers,
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
        signal,
      })

      if (timeoutId) clearTimeout(timeoutId)

      if (response.status === 429) {
        const retryAfter = response.headers.get('Retry-After')
        throw new RateLimitError(retryAfter ? parseInt(retryAfter) : undefined)
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new ApiError(response.status, errorData.message || response.statusText, errorData.code)
      }

      return await response.json()
    } catch (error: any) {
      if (timeoutId) clearTimeout(timeoutId)

      if (error.name === 'AbortError') {
        throw new ApiError(0, 'Request aborted', 'ABORTED')
      }
      if (error instanceof ApiError) throw error
      if (typeof navigator !== 'undefined' && !navigator.onLine) throw new NetworkError()
      throw new NetworkError(error.message)
    }
  }

  get<T>(endpoint: string, options?: Omit<RequestOptions, 'method' | 'body'>) {
    return this.request<T>(endpoint, { ...options, method: 'GET' })
  }
}

