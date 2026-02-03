'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/config/supabase'
import { realtimeDebugger, createRobustSubscription } from './realtimeHelpers'
import { realtimePersistence } from './realtimePersistence'

export function useRealtimeProducts(initialProducts = []) {
  const [products, setProducts] = useState(initialProducts)
  const [isConnected, setIsConnected] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [hasInitialized, setHasInitialized] = useState(false)

  useEffect(() => {
    // On Vercel, prefer server-side data over stale cache for initial render
    const isVercel = typeof window !== 'undefined' && window.location.hostname.includes('vercel.app')
    
    if (isVercel && initialProducts.length > 0) {
      console.log('🌍 Vercel deployment detected, using fresh server data')
      setProducts(initialProducts)
      setHasInitialized(true)
      // Clear any stale local cache on Vercel
      realtimePersistence.forceRefresh()
      return
    }
    
    // Load any stored realtime updates and merge with initial data
    const storedProducts = realtimePersistence.loadProducts()
    
    // Debug logging
    console.log('📦 Loading products:', {
      initial: initialProducts.length,
      stored: storedProducts?.length || 0
    })
    
    // If stored cache has more items than server, there might be stale deleted items
    if (storedProducts && storedProducts.length > initialProducts.length) {
      console.log('🧹 Cache has more items than server, checking for stale data...')
      
      // Find products in cache that aren't in server data
      const serverIds = new Set(initialProducts.map(p => p.id))
      const staleProducts = storedProducts.filter(p => !serverIds.has(p.id))
      
      if (staleProducts.length > 0) {
        console.log('🗑️ Found stale cached products (probably deleted):', staleProducts.map(p => p.name))
        console.log('🧹 Cleaning up cache...')
        realtimePersistence.forceRefresh()
      }
    }
    
    const mergedProducts = realtimePersistence.mergeProducts(initialProducts, storedProducts)
    
    if (mergedProducts.length > 0) {
      console.log('📦 Setting merged products:', mergedProducts.length)
      setProducts(mergedProducts)
      setHasInitialized(true)
    }
  }, [initialProducts]) // Watch for changes in initialProducts

  useEffect(() => {
    // Run diagnostic in development
    if (process.env.NODE_ENV === 'development') {
      realtimeDebugger.runDiagnostic(supabase)
    }

    const handleProductChange = async (payload) => {
      console.log('Product change detected:', payload)

      try {
        // Call revalidate API to update server cache
        if (typeof window !== 'undefined') {
          try {
            await fetch('/api/revalidate/products', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ path: '/products' })
            })
            console.log('✅ Cache revalidation triggered')
          } catch (revalidateError) {
            console.warn('⚠️ Cache revalidation failed:', revalidateError)
          }
        }

        if (payload.eventType === 'INSERT') {
          const { data } = await supabase
            .from('products')
            .select(`
              *,
              category:categories(*),
              images:product_images(*)
            `)
            .eq('id', payload.new.id)
            .single()

          if (data) {
            setProducts((current) => {
              const updated = [...current, data]
              realtimePersistence.saveProducts(updated)
              return updated
            })
          }
        }

        if (payload.eventType === 'UPDATE') {
          const { data } = await supabase
            .from('products')
            .select(`
              *,
              category:categories(*),
              images:product_images(*)
            `)
            .eq('id', payload.new.id)
            .single()

          if (data) {
            setProducts((current) => {
              const updated = current.map((p) => (p.id === data.id ? data : p))
              realtimePersistence.saveProducts(updated)
              return updated
            })
          }
        }

        if (payload.eventType === 'DELETE') {
          console.log('DELETE payload received:', JSON.stringify(payload, null, 2))
          
          // Try different ways to get the deleted product ID
          const deletedId = payload.old?.id || payload.new?.id || payload.id
          
          if (deletedId) {
            console.log('Attempting to delete product with ID:', deletedId)
            
            setProducts((current) => {
              console.log('Current products before delete:', current.length)
              const beforeDeleteIds = current.map(p => p.id)
              console.log('Product IDs before delete:', beforeDeleteIds)
              
              const updated = current.filter((p) => {
                const keep = p.id !== deletedId
                if (!keep) {
                  console.log('🗑️ Removing product:', p.name, 'ID:', p.id)
                }
                return keep
              })
              
              console.log('Products after delete:', updated.length, 'remaining')
              console.log('Filtered out product ID:', deletedId)
              
              // Force a visual update by creating a new array reference
              const finalUpdated = [...updated]
              realtimePersistence.saveProducts(finalUpdated)
              return finalUpdated
            })
          } else {
            console.error('❌ DELETE payload missing ID:', {
              payload,
              old_id: payload.old?.id,
              new_id: payload.new?.id,
              direct_id: payload.id
            })
          }
        }
      } catch (error) {
        console.error('Error handling product change:', error)
      }
    }

    const handleStatusChange = (status, currentRetryCount) => {
      setIsConnected(status === 'SUBSCRIBED')
      setRetryCount(currentRetryCount)
      
      // If connection keeps dropping, clear cache to force fresh data
      if (currentRetryCount >= 2) {
        console.log('🔄 Connection unstable, clearing product cache')
        realtimePersistence.forceRefresh()
      }
      
      // On Vercel, if real-time completely fails after max retries, refresh page
      if (typeof window !== 'undefined' && 
          status === 'CHANNEL_ERROR' && 
          currentRetryCount >= 5 &&
          window.location.hostname.includes('vercel.app')) {
        console.log('🌍 Real-time failed on Vercel, refreshing page for fresh data')
        setTimeout(() => window.location.reload(), 5000)
      }
    }

    // Setup robust subscription with retry logic
    const cleanup = createRobustSubscription(supabase, {
      channel: 'products-realtime-v2',
      table: 'products',
      handler: handleProductChange,
      maxRetries: 5,
      retryDelay: 3000,
      onStatusChange: handleStatusChange
    })

    return cleanup
  }, []) // Empty dependency - subscribe once

  return { 
    products, 
    isConnected, 
    retryCount,
    // For backward compatibility
    length: products.length 
  }
}