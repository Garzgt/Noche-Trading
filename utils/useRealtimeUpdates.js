'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/config/supabase'

/**
 * Comprehensive realtime hook that handles multiple tables with relationships
 * Designed to work reliably in Vercel serverless environment
 */
export function useRealtimeUpdates(initialData = {}) {
  const [data, setData] = useState(initialData)
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(Date.now())

  useEffect(() => {
    // Set initial data only once
    if (Object.keys(initialData).length > 0 && Object.keys(data).length === 0) {
      setData(initialData)
    }
  }, []) // Empty dependency array - only run once

  useEffect(() => {
    let channels = []
    let reconnectTimer = null
    let heartbeatTimer = null

    const setupRealtimeSubscriptions = () => {
      try {
        // Subscribe to products table changes
        const productsChannel = supabase
          .channel('products-realtime-comprehensive')
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: 'products',
            },
            async (payload) => {
              console.log('Product change detected:', payload)
              await handleProductChange(payload)
            }
          )
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: 'product_images',
            },
            async (payload) => {
              console.log('Product image change detected:', payload)
              await handleProductImageChange(payload)
            }
          )
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: 'delivery_proofs',
            },
            async (payload) => {
              console.log('Delivery proof change detected:', payload)
              await handleDeliveryProofChange(payload)
            }
          )
          .on(
            'postgres_changes',
            {
              event: '*',
              schema: 'public',
              table: 'categories',
            },
            async (payload) => {
              console.log('Category change detected:', payload)
              await handleCategoryChange(payload)
            }
          )
          .subscribe((status) => {
            console.log('Comprehensive subscription status:', status)
            setIsConnected(status === 'SUBSCRIBED')
            
            // Handle connection issues (common on Vercel)
            if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
              console.log('Comprehensive subscription failed, retrying in 10s...')
              setIsConnected(false)
              
              // Retry connection after 10 seconds
              reconnectTimer = setTimeout(() => {
                channels.forEach(channel => supabase.removeChannel(channel))
                setupRealtimeSubscriptions()
              }, 10000)
            }
          })

        channels = [productsChannel]

        // Set up heartbeat to keep connection alive
        heartbeatTimer = setInterval(() => {
          setLastUpdate(Date.now())
        }, 30000) // Every 30 seconds

      } catch (error) {
        console.error('Error setting up comprehensive subscription:', error)
        setIsConnected(false)
      }
    }

    const handleProductChange = async (payload) => {
      try {
        if (payload.eventType === 'INSERT') {
          const { data: productData } = await supabase
            .from('products')
            .select(`
              *,
              category:categories(*),
              images:product_images(*)
            `)
            .eq('id', payload.new.id)
            .single()

          if (productData) {
            setData((current) => ({
              ...current,
              products: current.products ? [...current.products, productData] : [productData]
            }))
          }
        }

        if (payload.eventType === 'UPDATE') {
          const { data: productData } = await supabase
            .from('products')
            .select(`
              *,
              category:categories(*),
              images:product_images(*)
            `)
            .eq('id', payload.new.id)
            .single()

          if (productData) {
            setData((current) => ({
              ...current,
              products: current.products ? current.products.map((p) => (p.id === productData.id ? productData : p)) : []
            }))
          }
        }

        if (payload.eventType === 'DELETE') {
          setData((current) => ({
            ...current,
            products: current.products ? current.products.filter((p) => p.id !== payload.old.id) : []
          }))
        }
      } catch (error) {
        console.error('Error handling product change:', error)
      }
    }

    const handleProductImageChange = async (payload) => {
      try {
        // When product images change, refresh the related product
        const productId = payload.new?.product_id || payload.old?.product_id
        if (productId) {
          const { data: productData } = await supabase
            .from('products')
            .select(`
              *,
              category:categories(*),
              images:product_images(*)
            `)
            .eq('id', productId)
            .single()

          if (productData) {
            setData((current) => ({
              ...current,
              products: current.products ? current.products.map((p) => (p.id === productData.id ? productData : p)) : []
            }))
          }
        }
      } catch (error) {
        console.error('Error handling product image change:', error)
      }
    }

    const handleDeliveryProofChange = async (payload) => {
      try {
        if (payload.eventType === 'INSERT') {
          const { data: deliveryData } = await supabase
            .from('delivery_proofs')
            .select(`
              *,
              category:categories(id, name)
            `)
            .eq('id', payload.new.id)
            .single()

          if (deliveryData) {
            setData((current) => ({
              ...current,
              deliveries: current.deliveries ? [deliveryData, ...current.deliveries] : [deliveryData]
            }))
          }
        }

        if (payload.eventType === 'UPDATE') {
          const { data: deliveryData } = await supabase
            .from('delivery_proofs')
            .select(`
              *,
              category:categories(id, name)
            `)
            .eq('id', payload.new.id)
            .single()

          if (deliveryData) {
            setData((current) => ({
              ...current,
              deliveries: current.deliveries ? current.deliveries.map((d) => (d.id === deliveryData.id ? deliveryData : d)) : []
            }))
          }
        }

        if (payload.eventType === 'DELETE') {
          setData((current) => ({
            ...current,
            deliveries: current.deliveries ? current.deliveries.filter((d) => d.id !== payload.old.id) : []
          }))
        }
      } catch (error) {
        console.error('Error handling delivery proof change:', error)
      }
    }

    const handleCategoryChange = async (payload) => {
      try {
        // When categories change, we need to refresh related products and deliveries
        if (payload.eventType === 'UPDATE' || payload.eventType === 'DELETE') {
          // For simplicity, we could refresh all data or handle specific updates
          console.log('Category changed, consider refreshing related data')
        }
      } catch (error) {
        console.error('Error handling category change:', error)
      }
    }

    // Initial setup
    setupRealtimeSubscriptions()

    // Cleanup function
    return () => {
      if (reconnectTimer) {
        clearTimeout(reconnectTimer)
      }
      if (heartbeatTimer) {
        clearInterval(heartbeatTimer)
      }
      channels.forEach(channel => supabase.removeChannel(channel))
      setIsConnected(false)
    }
  }, []) // Empty dependency - subscribe once

  return { 
    data, 
    isConnected, 
    lastUpdate,
    products: data.products || [],
    deliveries: data.deliveries || []
  }
}