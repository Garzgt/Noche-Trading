import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Optimized configuration for Vercel serverless environment
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,  // Reduce events for serverless
    },
    heartbeatIntervalMs: 30000,  // Longer heartbeat for edge functions
    reconnectAfterMs: (tries) => Math.min(tries * 1000, 10000), // Max 10s between retries
  },
  auth: {
    persistSession: typeof window !== 'undefined',
    detectSessionInUrl: false,
  },
  global: {
    headers: {
      'x-client-info': 'supabase-js-web',
    },
  },
})