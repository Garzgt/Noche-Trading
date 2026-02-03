/**
 * Utility functions to help debug and handle Supabase realtime issues,
 * especially on Vercel serverless environment
 */

export const realtimeDebugger = {
  /**
   * Log environment info for debugging
   */
  logEnvironment() {
    console.log('🔍 Realtime Debug Info:', {
      environment: process.env.NODE_ENV,
      isVercel: !!process.env.VERCEL,
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'Server',
      timestamp: new Date().toISOString(),
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ? 'Set ✅' : 'Missing ❌',
      supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Set ✅' : 'Missing ❌'
    })
  },

  /**
   * Test Supabase connection
   */
  async testConnection(supabase) {
    try {
      console.log('🧪 Testing Supabase connection...')
      
      const { data, error } = await supabase
        .from('categories')
        .select('id')
        .limit(1)
      
      if (error) {
        console.error('❌ Supabase connection failed:', error)
        return false
      }
      
      console.log('✅ Supabase connection successful')
      return true
    } catch (error) {
      console.error('❌ Supabase connection error:', error)
      return false
    }
  },

  /**
   * Test realtime capabilities
   */
  async testRealtimeCapabilities(supabase) {
    try {
      console.log('🔄 Testing realtime capabilities...')
      
      const channel = supabase.channel('test-channel')
      
      return new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.log('⏰ Realtime test timed out')
          supabase.removeChannel(channel)
          resolve(false)
        }, 10000) // 10 second timeout
        
        channel
          .subscribe((status) => {
            console.log('🔄 Realtime test status:', status)
            
            if (status === 'SUBSCRIBED') {
              console.log('✅ Realtime capabilities working')
              clearTimeout(timeout)
              supabase.removeChannel(channel)
              resolve(true)
            } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
              console.log('❌ Realtime capabilities failed')
              clearTimeout(timeout)
              supabase.removeChannel(channel)
              resolve(false)
            }
          })
      })
    } catch (error) {
      console.error('❌ Realtime test error:', error)
      return false
    }
  },

  /**
   * Run comprehensive diagnostic
   */
  async runDiagnostic(supabase) {
    console.log('🚀 Starting Supabase Realtime Diagnostic...')
    this.logEnvironment()
    
    const connectionOk = await this.testConnection(supabase)
    const realtimeOk = await this.testRealtimeCapabilities(supabase)
    
    console.log('📊 Diagnostic Results:', {
      connection: connectionOk ? '✅' : '❌',
      realtime: realtimeOk ? '✅' : '❌',
      overall: (connectionOk && realtimeOk) ? '✅ All Good' : '❌ Issues Found'
    })
    
    if (!connectionOk) {
      console.log('💡 Connection Issue: Check your NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
    }
    
    if (!realtimeOk) {
      console.log('💡 Realtime Issue: Check if realtime is enabled in your Supabase project')
      console.log('💡 Vercel Issue: Realtime may be limited in serverless environments')
    }
    
    return { connectionOk, realtimeOk }
  }
}

/**
 * Wrapper function to handle realtime subscription errors gracefully
 */
export function withRealtimeErrorHandling(subscriptionFn, tableName = 'unknown') {
  return async (...args) => {
    try {
      return await subscriptionFn(...args)
    } catch (error) {
      console.error(`❌ Realtime error for table '${tableName}':`, error)
      
      // Log specific error types
      if (error.message?.includes('websocket')) {
        console.log('💡 WebSocket error detected - common on serverless platforms')
      }
      
      if (error.message?.includes('timeout')) {
        console.log('💡 Timeout error - may need to increase retry intervals')
      }
      
      if (error.message?.includes('authentication')) {
        console.log('💡 Auth error - check your Supabase RLS policies')
      }
      
      // Return a safe fallback
      return null
    }
  }
}

/**
 * Enhanced subscription setup with retry logic
 */
export function createRobustSubscription(supabase, config) {
  const {
    channel,
    table,
    handler,
    maxRetries = 3,
    retryDelay = 3000,
    onStatusChange
  } = config

  let retryCount = 0
  let currentChannel = null
  let isCleaningUp = false
  let connectionTimer = null

  const setupSubscription = () => {
    if (isCleaningUp) return

    try {
      // Clean up existing channel first
      if (currentChannel) {
        supabase.removeChannel(currentChannel)
      }

      currentChannel = supabase
        .channel(`${channel}-${Date.now()}`) // Unique channel name to avoid conflicts
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table
        }, withRealtimeErrorHandling(handler, table))
        .subscribe((status) => {
          console.log(`📡 ${table} subscription status:`, status)
          
          if (onStatusChange && !isCleaningUp) {
            onStatusChange(status, retryCount)
          }
          
          if (status === 'SUBSCRIBED') {
            retryCount = 0 // Reset on successful connection
            
            // Clear any pending reconnection timer
            if (connectionTimer) {
              clearTimeout(connectionTimer)
              connectionTimer = null
            }
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            if (!isCleaningUp && retryCount < maxRetries) {
              retryCount++
              console.log(`🔄 Retrying ${table} subscription (${retryCount}/${maxRetries}) in ${retryDelay}ms...`)
              
              // Avoid rapid reconnection attempts
              connectionTimer = setTimeout(() => {
                if (!isCleaningUp) {
                  setupSubscription()
                }
              }, retryDelay * retryCount) // Exponential backoff
            } else if (!isCleaningUp) {
              console.log(`❌ Max retries reached for ${table} subscription`)
            }
          }
        })
    } catch (error) {
      console.error(`❌ Failed to setup ${table} subscription:`, error)
      
      if (!isCleaningUp && retryCount < maxRetries) {
        retryCount++
        connectionTimer = setTimeout(() => {
          if (!isCleaningUp) {
            setupSubscription()
          }
        }, retryDelay * retryCount)
      }
    }
  }

  setupSubscription()

  return () => {
    isCleaningUp = true
    
    if (connectionTimer) {
      clearTimeout(connectionTimer)
      connectionTimer = null
    }
    
    if (currentChannel) {
      try {
        supabase.removeChannel(currentChannel)
      } catch (error) {
        console.warn('Error cleaning up channel:', error)
      }
      currentChannel = null
    }
  }
}