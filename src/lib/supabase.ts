import { createClient } from '@supabase/supabase-js'

const projectUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()

const hasAnySupabaseConfig = Boolean(projectUrl || publishableKey)
const isAllowedProjectUrl = (() => {
  if (!projectUrl) return false
  try {
    const url = new URL(projectUrl)
    return url.protocol === 'https:' || (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname))
  } catch {
    return false
  }
})()

export const isSupabaseConfigured = Boolean(isAllowedProjectUrl && publishableKey)
export const isSupabaseMisconfigured = hasAnySupabaseConfig && !isSupabaseConfigured
export const supabase = isSupabaseConfigured
  ? createClient(projectUrl!, publishableKey!, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true },
    })
  : null
