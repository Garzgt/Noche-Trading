/**
 * Utilities for persisting realtime updates across navigation
 */

const STORAGE_KEYS = {
  REALTIME_PRODUCTS: 'noche_realtime_products',
  REALTIME_DELIVERIES: 'noche_realtime_deliveries',
  LAST_UPDATE: 'noche_last_update'
}

// Session storage duration (5 minutes)
const STORAGE_DURATION = 5 * 60 * 1000

export const realtimePersistence = {
  /**
   * Save realtime updates to session storage
   */
  saveProducts(products) {
    try {
      const data = {
        products,
        timestamp: Date.now()
      }
      sessionStorage.setItem(STORAGE_KEYS.REALTIME_PRODUCTS, JSON.stringify(data))
    } catch (error) {
      console.warn('Failed to save products to session storage:', error)
    }
  },

  /**
   * Load realtime products from session storage
   */
  loadProducts() {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEYS.REALTIME_PRODUCTS)
      if (!stored) return null

      const data = JSON.parse(stored)
      
      // Check if data is still fresh (within 5 minutes)
      if (Date.now() - data.timestamp > STORAGE_DURATION) {
        sessionStorage.removeItem(STORAGE_KEYS.REALTIME_PRODUCTS)
        return null
      }

      return data.products
    } catch (error) {
      console.warn('Failed to load products from session storage:', error)
      return null
    }
  },

  /**
   * Save realtime deliveries to session storage
   */
  saveDeliveries(deliveries) {
    try {
      const data = {
        deliveries,
        timestamp: Date.now()
      }
      sessionStorage.setItem(STORAGE_KEYS.REALTIME_DELIVERIES, JSON.stringify(data))
    } catch (error) {
      console.warn('Failed to save deliveries to session storage:', error)
    }
  },

  /**
   * Load realtime deliveries from session storage
   */
  loadDeliveries() {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEYS.REALTIME_DELIVERIES)
      if (!stored) return null

      const data = JSON.parse(stored)
      
      // Check if data is still fresh
      if (Date.now() - data.timestamp > STORAGE_DURATION) {
        sessionStorage.removeItem(STORAGE_KEYS.REALTIME_DELIVERIES)
        return null
      }

      return data.deliveries
    } catch (error) {
      console.warn('Failed to load deliveries from session storage:', error)
      return null
    }
  },

  /**
   * Force refresh stored data (useful when deletions aren't syncing properly)
   */
  forceRefresh() {
    try {
      // Clear all stored data to force fresh fetch
      Object.values(STORAGE_KEYS).forEach(key => {
        sessionStorage.removeItem(key)
      })
      console.log('🔄 Forced refresh of realtime cache')
    } catch (error) {
      console.warn('Failed to force refresh:', error)
    }
  },

  /**
   * Clear all stored realtime data
   */
  clearAll() {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        sessionStorage.removeItem(key)
      })
    } catch (error) {
      console.warn('Failed to clear session storage:', error)
    }
  },

  /**
   * Merge stored data with initial data - PRIORITIZE SERVER DATA
   */
  mergeProducts(initialProducts, storedProducts) {
    if (!storedProducts || !Array.isArray(storedProducts)) {
      return initialProducts
    }

    console.log('🔄 Merging products:', {
      server: initialProducts.length,
      cached: storedProducts.length
    })

    // Create a map of server products by ID - this is the source of truth
    const serverProductMap = new Map(initialProducts.map(p => [p.id, p]))
    
    // Only keep cached products that are NEWER than what we have from server
    // and don't exist in server data (meaning they were added via realtime)
    const realtimeOnlyProducts = storedProducts.filter(cachedProduct => {
      const existsOnServer = serverProductMap.has(cachedProduct.id)
      
      if (existsOnServer) {
        // Product exists on server, don't add from cache (server wins)
        console.log('🗂️ Product exists on server, using server version:', cachedProduct.name)
        return false
      } else {
        // Product only in cache (probably added via realtime), keep it
        console.log('✨ Keeping realtime-only product:', cachedProduct.name)
        return true
      }
    })
    
    console.log('📊 Merge result:', {
      serverProducts: initialProducts.length,
      realtimeOnly: realtimeOnlyProducts.length,
      total: initialProducts.length + realtimeOnlyProducts.length
    })

    // Server products + realtime-only products
    return [...initialProducts, ...realtimeOnlyProducts]
  },

  /**
   * Merge stored deliveries with initial deliveries - PRIORITIZE SERVER DATA
   */
  mergeDeliveries(initialDeliveries, storedDeliveries) {
    if (!storedDeliveries || !Array.isArray(storedDeliveries)) {
      return initialDeliveries
    }

    console.log('🔄 Merging deliveries:', {
      server: initialDeliveries.length,
      cached: storedDeliveries.length
    })

    // Create a map of server deliveries by ID - this is the source of truth
    const serverDeliveryMap = new Map(initialDeliveries.map(d => [d.id, d]))
    
    // Only keep cached deliveries that don't exist in server data (realtime additions)
    const realtimeOnlyDeliveries = storedDeliveries.filter(cachedDelivery => {
      const existsOnServer = serverDeliveryMap.has(cachedDelivery.id)
      
      if (existsOnServer) {
        // Delivery exists on server, don't add from cache (server wins)
        console.log('🗂️ Delivery exists on server, using server version:', cachedDelivery.id)
        return false
      } else {
        // Delivery only in cache (probably added via realtime), keep it
        console.log('✨ Keeping realtime-only delivery:', cachedDelivery.id)
        return true
      }
    })

    console.log('📊 Delivery merge result:', {
      serverDeliveries: initialDeliveries.length,
      realtimeOnly: realtimeOnlyDeliveries.length,
      total: realtimeOnlyDeliveries.length + initialDeliveries.length
    })

    // Realtime-only deliveries first (newest), then server deliveries
    return [...realtimeOnlyDeliveries, ...initialDeliveries]
  }
}