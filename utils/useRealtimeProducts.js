'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/config/supabase'

export function useRealtimeProducts(initialProducts = []) {
  const [products, setProducts] = useState(initialProducts)

  useEffect(() => {
    // Set initial data only once
    if (initialProducts.length > 0 && products.length === 0) {
      setProducts(initialProducts)
    }
  }, []) // Empty dependency array - only run once

  useEffect(() => {
    // Subscribe to product changes
    const channel = supabase
      .channel('products-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'products',
        },
        async (payload) => {
          console.log('Product change detected:', payload)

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
              setProducts((current) => [...current, data])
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
              setProducts((current) =>
                current.map((p) => (p.id === data.id ? data : p))
              )
            }
          }

          if (payload.eventType === 'DELETE') {
            setProducts((current) =>
              current.filter((p) => p.id !== payload.old.id)
            )
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, []) // Empty dependency - subscribe once

  return products
}