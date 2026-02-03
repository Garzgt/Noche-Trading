'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from '@/config/supabase'
import { realtimeDebugger, createRobustSubscription } from './realtimeHelpers'
import { realtimePersistence } from './realtimePersistence'

export function useRealtimeDeliveries(initialDeliveries = []) {
  const [deliveries, setDeliveries] = useState(initialDeliveries)
  const [isConnected, setIsConnected] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [hasInitialized, setHasInitialized] = useState(false)
  const [error, setError] = useState(null)
  const cleanupRef = useRef(null)

  useEffect(() => {
    try {
      // Load any stored realtime updates and merge with initial data
      const storedDeliveries = realtimePersistence.loadDeliveries()
      const mergedDeliveries = realtimePersistence.mergeDeliveries(initialDeliveries || [], storedDeliveries)
      
      if (mergedDeliveries.length > 0) {
        setDeliveries(mergedDeliveries)
        setHasInitialized(true)
      } else if (Array.isArray(initialDeliveries) && initialDeliveries.length > 0) {
        setDeliveries(initialDeliveries)
        setHasInitialized(true)
      }
    } catch (error) {
      console.error('Error initializing deliveries:', error)
      setError(error)
      // Fallback to initial data
      if (Array.isArray(initialDeliveries)) {
        setDeliveries(initialDeliveries)
        setHasInitialized(true)
      }
    }
  }, [initialDeliveries])

  const handleDeliveryChange = useCallback(async (payload) => {
    try {
      console.log('Delivery proof change detected:', payload)

      if (!payload || !payload.eventType) {
        console.warn('Invalid payload received:', payload)
        return
      }

      if (payload.eventType === 'INSERT') {
        if (!payload.new?.id) {
          console.warn('INSERT payload missing new.id:', payload)
          return
        }

        const { data, error } = await supabase
          .from('delivery_proofs')
          .select(`
            *,
            category:categories(id, name)
          `)
          .eq('id', payload.new.id)
          .single()

        if (error) {
          console.error('Error fetching inserted delivery:', error)
          return
        }

        if (data) {
          setDeliveries((current) => {
            const exists = current.find(d => d.id === data.id)
            if (exists) {
              console.log('Delivery already exists, skipping INSERT')
              return current
            }
            const updated = [data, ...current]
            realtimePersistence.saveDeliveries(updated)
            return updated
          })
        }
      }

      if (payload.eventType === 'UPDATE') {
        if (!payload.new?.id) {
          console.warn('UPDATE payload missing new.id:', payload)
          return
        }

        const { data, error } = await supabase
          .from('delivery_proofs')
          .select(`
            *,
            category:categories(id, name)
          `)
          .eq('id', payload.new.id)
          .single()

        if (error) {
          console.error('Error fetching updated delivery:', error)
          return
        }

        if (data) {
          setDeliveries((current) => {
            const updated = current.map((d) => (d.id === data.id ? data : d))
            realtimePersistence.saveDeliveries(updated)
            return updated
          })
        }
      }

      if (payload.eventType === 'DELETE') {
        console.log('DELETE delivery payload:', payload)
        const deletedId = payload.old?.id
        
        if (!deletedId) {
          console.warn('DELETE delivery payload missing old.id:', payload)
          return
        }
          
        setDeliveries((current) => {
          const updated = current.filter((d) => d.id !== deletedId)
          console.log('Filtered deliveries after delete:', updated.length, 'remaining')
          realtimePersistence.saveDeliveries(updated)
          return updated
        })
      }
    } catch (error) {
      console.error('Error handling delivery proof change:', error)
      setError(error)
    }
  }, [])

  const handleStatusChange = useCallback((status, currentRetryCount) => {
    setIsConnected(status === 'SUBSCRIBED')
    setRetryCount(currentRetryCount)
    
    // Clear error on successful connection
    if (status === 'SUBSCRIBED') {
      setError(null)
    }
    
    // If connection keeps dropping, clear cache to force fresh data
    if (currentRetryCount >= 2) {
      console.log('🔄 Connection unstable, clearing delivery cache')
      realtimePersistence.forceRefresh()
    }
  }, [])

  useEffect(() => {
    // Prevent multiple subscriptions
    if (cleanupRef.current) {
      console.log('Cleaning up existing subscription before creating new one')
      cleanupRef.current()
      cleanupRef.current = null
    }

    // Only setup if we have Supabase client and we're in the browser
    if (!supabase || typeof window === 'undefined') {
      console.log('Skipping realtime setup - not in browser or no supabase client')
      return
    }

    try {
      // Run diagnostic in development
      if (process.env.NODE_ENV === 'development') {
        realtimeDebugger.runDiagnostic(supabase)
      }

      // Setup robust subscription with retry logic
      const cleanup = createRobustSubscription(supabase, {
        channel: 'delivery-proofs-realtime-v3',
        table: 'delivery_proofs',
        handler: handleDeliveryChange,
        maxRetries: 5,
        retryDelay: 3000,
        onStatusChange: handleStatusChange
      })

      cleanupRef.current = cleanup

      return () => {
        if (cleanupRef.current) {
          cleanupRef.current()
          cleanupRef.current = null
        }
      }
    } catch (error) {
      console.error('Error setting up realtime subscription:', error)
      setError(error)
    }
  }, [handleDeliveryChange, handleStatusChange])

  return { 
    deliveries, 
    isConnected, 
    retryCount,
    error,
    length: deliveries.length 
  }
}