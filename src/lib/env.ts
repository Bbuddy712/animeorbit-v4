import { z } from 'zod'

// Shared env schema (client-safe only)
// Local/dev: allow boot without supplying Supabase keys.
const envSchema = z.object({
  VITE_SUPABASE_URL: z.string().url().optional(),
  VITE_SUPABASE_PUBLISHABLE_KEY: z.string().optional(),
  VITE_GA_MEASUREMENT_ID: z.string().optional(),
})

export type Env = z.infer<typeof envSchema>

export const env = envSchema.parse(import.meta.env)

