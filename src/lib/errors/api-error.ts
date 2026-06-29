export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public code?: string,
    public originalError?: unknown
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export class NetworkError extends ApiError {
  constructor(message = 'Network error') {
    super(0, message, 'NETWORK_ERROR')
  }
}

export class RateLimitError extends ApiError {
  constructor(retryAfter?: number) {
    super(429, 'Rate limit exceeded', 'RATE_LIMIT', { retryAfter })
  }
}
