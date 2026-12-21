import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Server-only client that bypasses row level security.
 * Returns null when the service role key is not configured, so callers can
 * show a useful message instead of crashing.
 */
export function getServiceClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    console.error('Supabase service client unavailable: SUPABASE_SERVICE_ROLE_KEY is not set')
    return null
  }
  return createClient(url, key)
}
