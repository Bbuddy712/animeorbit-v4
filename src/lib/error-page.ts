// Branded error page for production errors (from spec pattern, recreated cleanly)
export function renderErrorPage() {
  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AnimeOrbit V3 — Error</title>
  <style>
    body { background: #071120; color: #f8fafc; font-family: system-ui; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
    .container { text-align: center; max-width: 420px; padding: 2rem; }
    h1 { color: #ef4444; font-size: 2rem; margin-bottom: 1rem; }
    p { color: #94a3b8; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Application Error</h1>
    <p>Something went wrong while loading AnimeOrbit V3.</p>
    <p style="margin-top: 1.5rem; font-size: 0.875rem; opacity: 0.7;">Please try refreshing the page.</p>
  </div>
</body>
</html>`
}
