// Placeholder for global error capture (from spec pattern)
let lastError: Error | null = null

export function captureError(error: Error) {
  lastError = error
  console.error('[AnimeOrbit V3 Error Capture]', error)
}

export function consumeLastCapturedError() {
  const err = lastError
  lastError = null
  return err
}
