export function validateProductionEnv() {
  const required = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_PUBLISHABLE_KEY'];
  const missing = required.filter(key => !import.meta.env[key]);
  if (missing.length > 0) {
    console.warn('Missing production env vars:', missing);
  }
}
