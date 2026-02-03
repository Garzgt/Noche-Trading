import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
}

// Enhanced configuration for Vercel serverless environment
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,  // Reduce events for serverless
    },
    heartbeatIntervalMs: 30000,  // Longer heartbeat for edge functions
    reconnectAfterMs: (tries) => Math.min(tries * 2000, 30000), // Progressive backoff up to 30s
    timeout: 20000, // 20 second timeout
  },
  auth: {
    persistSession: typeof window !== 'undefined',
    detectSessionInUrl: false,
    autoRefreshToken: false, // Disable for serverless
  },
  global: {
    headers: {
      'x-client-info': 'supabase-js-web',
    },
  },
})