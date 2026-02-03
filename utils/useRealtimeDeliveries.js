'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/config/supabase'
import { realtimeDebugger, createRobustSubscription } from './realtimeHelpers'
import { realtimePersistence } from './realtimePersistence'

export function useRealtimeDeliveries(initialDeliveries = []) {
  const [deliveries, setDeliveries] = useState(initialDeliveries)
  const [isConnected, setIsConnected] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [hasInitialized, setHasInitialized] = useState(false)

  useEffect(() => {
    // Load any stored realtime updates and merge with initial data
    const storedDeliveries = realtimePersistence.loadDeliveries()
    const mergedDeliveries = realtimePersistence.mergeDeliveries(initialDeliveries, storedDeliveries)
    
    if (mergedDeliveries.length > 0) {
      setDeliveries(mergedDeliveries)
      setHasInitialized(true)
    }
  }, [initialDeliveries]) // Watch for changes in initialDeliveries

  useEffect(() => {
    // Run diagnostic in development
    if (process.env.NODE_ENV === 'development') {
      realtimeDebugger.runDiagnostic(supabase)
    }

    const handleDeliveryChange = async (payload) => {
      console.log('Delivery proof change detected:', payload)

      try {
        if (payload.eventType === 'INSERT') {
          const { data } = await supabase
            .from('delivery_proofs')
            .select(`
              *,
              category:categories(id, name)
            `)
            .eq('id', payload.new.id)
            .single()

          if (data) {
            setDeliveries((current) => {
              const updated = [data, ...current]
              realtimePersistence.saveDeliveries(updated)
              return updated
            })
          }
        }

        if (payload.eventType === 'UPDATE') {
          const { data } = await supabase
            .from('delivery_proofs')
            .select(`
              *,
              category:categories(id, name)
            `)
            .eq('id', payload.new.id)
            .single()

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
          
          if (deletedId) {
            setDeliveries((current) => {
              const updated = current.filter((d) => d.id !== deletedId)
              console.log('Filtered deliveries after delete:', updated.length, 'remaining')
              realtimePersistence.saveDeliveries(updated)
              return updated
            })
          } else {
            console.warn('DELETE delivery payload missing id:', payload)
          }
        }
      } catch (error) {
        console.error('Error handling delivery proof change:', error)
      }
    }

    const handleStatusChange = (status, currentRetryCount) => {
      setIsConnected(status === 'SUBSCRIBED')
      setRetryCount(currentRetryCount)
      
      // If connection keeps dropping, clear cache to force fresh data
      if (currentRetryCount >= 2) {
        console.log('🔄 Connection unstable, clearing delivery cache')
        realtimePersistence.forceRefresh()
      }
    }

    // Setup robust subscription with retry logic
    const cleanup = createRobustSubscription(supabase, {
      channel: 'delivery-proofs-realtime-v2',
      table: 'delivery_proofs',
      handler: handleDeliveryChange,
      maxRetries: 5,
      retryDelay: 3000,
      onStatusChange: handleStatusChange
    })

    return cleanup
  }, []) // Empty dependency - subscribe once

  return { 
    deliveries, 
    isConnected, 
    retryCount,
    // For backward compatibility
    length: deliveries.length 
  }
}