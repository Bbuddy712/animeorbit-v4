// Central app configuration
export const config = {
  api: {
    jikanBaseUrl: 'https://api.jikan.moe/v4', // Future
    timeout: 10000,
  },
  cache: {
    defaultStaleTime: 5 * 60 * 1000,
  },
}
