'use client'

import { useState } from 'react'
import styles from './page.module.css'
import Container from '@/components/shared/Container'
import PageTitle from '@/components/shared/PageTitle'
import ProductCard from './components/ProductCard'
import ProductFilter from './components/ProductFilter'
import SearchBar from './components/SearchBar'
import EmptyState from '@/components/ui/EmptyState'
import RealtimeStatus from '@/components/ui/RealtimeStatus'
import { useRealtimeProducts } from '@/utils/useRealtimeProducts'

export default function ProductsClient({ initialProducts, categories }) {
  // Use real-time hook
  const { products, isConnected, retryCount } = useRealtimeProducts(initialProducts)
  
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Debug: Log product count changes
  console.log('ProductsClient render - products count:', products.length)

  // Debug function for development and emergency refresh
  const handleForceRefresh = async () => {
    if (typeof window !== 'undefined') {
      try {
        // Clear local cache first
        sessionStorage.removeItem('noche_realtime_products')
        
        // Call revalidate API
        const response = await fetch('/api/revalidate/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: '/products' })
        })
        
        if (response.ok) {
          console.log('✅ Server cache cleared, refreshing...')
        }
        
        // Force reload
        window.location.reload()
      } catch (error) {
        console.error('Force refresh failed:', error)
        window.location.reload()
      }
    }
  }

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory = !selectedCategory || product.category_id === selectedCategory
    const matchesSearch = !searchQuery || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesCategory && matchesSearch
  })

  return (
    <div className={styles.page}>
      <RealtimeStatus isConnected={isConnected} retryCount={retryCount} />
      <Container>
        <PageTitle subtitle="Browse our complete range of building materials">
          Our Products
        </PageTitle>

        <div className={styles.filters}>
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search products..."
          />
          <ProductFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
          
          {/* Debug refresh button - only in development or when connection issues */}
          {(process.env.NODE_ENV === 'development' || !isConnected || retryCount > 2) && (
            <button 
              onClick={handleForceRefresh}
              style={{
                padding: '8px 16px',
                background: isConnected ? '#ff6b6b' : '#ffa500',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
              title={isConnected ? "Force refresh" : "Connection issues - click to refresh"}
            >
              {isConnected ? 'Force Refresh' : 'Refresh Data'}
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            icon={
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            }
            title="No products found"
            description="Try adjusting your filters or search query"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
              />
            ))}
          </div>
        )}
      </Container>
    </div>
  )
}