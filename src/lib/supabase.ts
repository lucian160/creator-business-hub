import { createClient } from '@supabase/supabase-js'

// Vite exposes variables prefixed with VITE_ to browser-side code.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

// Keep the client null until both public environment values exist.
// This avoids failing during foundation setup; only the VITE anon/publishable key belongs here.
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
