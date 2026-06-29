import { env } from './env'

// Client-safe environment access
export const clientEnv = {
  supabaseUrl: env.VITE_SUPABASE_URL,
  supabaseKey: env.VITE_SUPABASE_PUBLISHABLE_KEY,
  gaId: env.VITE_GA_MEASUREMENT_ID,
}
