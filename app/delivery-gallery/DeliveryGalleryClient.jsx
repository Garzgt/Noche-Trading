'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import styles from './DeliveryGalleryClient.module.css'
import CategoryFilter from './components/CategoryFilter'
import DeliveryGrid from './components/DeliveryGrid'
import EmptyState from '@/components/ui/EmptyState'
import RealtimeStatus from '@/components/ui/RealtimeStatus'
import { useRealtimeDeliveries } from '@/utils/useRealtimeDeliveries'

// Dynamically import Lightbox to avoid CSS preload warnings
const Lightbox = dynamic(() => import('./components/Lightbox'), {
  ssr: false
})

export default function DeliveryGalleryClient({ initialDeliveries, categories }) {
  // Use real-time hook for deliveries
  const { deliveries, isConnected, retryCount, error } = useRealtimeDeliveries(initialDeliveries || [])
  
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  // Ensure deliveries and categories are always arrays
  const safeDeliveries = Array.isArray(deliveries) ? deliveries : []
  const safeCategories = Array.isArray(categories) ? categories : []

  // Filter deliveries
  const filteredDeliveries = selectedCategory
    ? safeDeliveries.filter((d) => d.category_id === selectedCategory)
    : safeDeliveries

  // Open lightbox
  const openLightbox = (index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  // Navigate lightbox
  const goToPrevious = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? filteredDeliveries.length - 1 : prev - 1
    )
  }

  const goToNext = () => {
    setLightboxIndex((prev) =>
      prev === filteredDeliveries.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <div className={styles.gallery}>
      <RealtimeStatus isConnected={isConnected} retryCount={retryCount} error={error} />
      {/* Category Filter */}
      <CategoryFilter
        categories={safeCategories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
        counts={getCategoryCounts(safeDeliveries)}
      />

      {/* Gallery Grid */}
      {filteredDeliveries.length === 0 ? (
        <EmptyState
          icon={
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          }
          title="No deliveries found"
          description="There are no delivery proofs in this category yet."
        />
      ) : (
        <DeliveryGrid
          deliveries={filteredDeliveries}
          onImageClick={openLightbox}
        />
      )}

      {/* Lightbox */}
      {lightboxOpen && filteredDeliveries.length > 0 && (
        <Lightbox
          deliveries={filteredDeliveries}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrevious={goToPrevious}
          onNext={goToNext}
        />
      )}
    </div>
  )
}

// Helper to count deliveries per category
function getCategoryCounts(deliveries) {
  const counts = {}
  deliveries.forEach((d) => {
    if (d.category_id) {
      counts[d.category_id] = (counts[d.category_id] || 0) + 1
    }
  })
  return counts
}