import { z } from 'zod'

// Node globals used by TanStack Start server runtime.
// (Dev/local should still boot even if secrets are missing.)


// Server-only secrets (never exposed to client)
const serverEnvSchema = z.object({
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_PUBLISHABLE_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),
})

// In local/dev we want the app to boot even if secrets are missing.
export function validateEnvAtStartup() {
  const result = serverEnvSchema.safeParse(process.env)
  if (!result.success) {
    console.warn('Environment validation failed (dev fallback mode):', result.error)
    return
  }
}

