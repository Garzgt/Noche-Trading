'use client'

import { useEffect, useCallback } from 'react'
import Image from 'next/image'
import styles from './Lightbox.module.css'
import { getImageUrl } from '@/utils/helpers'
import { formatDateShort } from '@/utils/formatters'

export default function Lightbox({
  deliveries,
  currentIndex,
  onClose,
  onPrevious,
  onNext,
}) {
  const currentDelivery = deliveries[currentIndex]

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrevious()
      if (e.key === 'ArrowRight') onNext()
    },
    [onClose, onPrevious, onNext]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [handleKeyDown])

  if (!currentDelivery) return null

  return (
    <div className={styles.lightbox} onClick={onClose}>
      {/* Close Button */}
      <button className={styles.closeButton} onClick={onClose} aria-label="Close">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Previous Button */}
      {deliveries.length > 1 && (
        <button
          className={`${styles.navButton} ${styles.prevButton}`}
          onClick={(e) => {
            e.stopPropagation()
            onPrevious()
          }}
          aria-label="Previous image"
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}

      {/* Image Container */}
      <div className={styles.imageContainer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.imageWrapper}>
          <Image
            src={getImageUrl(currentDelivery.image_url)}
            alt={currentDelivery.location || 'Delivery'}
            fill
            className={styles.image}
            sizes="100vw"
            priority
          />
        </div>

        {/* Info */}
        <div className={styles.info}>
          <div className={styles.infoLeft}>
            {currentDelivery.category && (
              <span className={styles.category}>{currentDelivery.category.name}</span>
            )}
            {currentDelivery.location && (
              <span className={styles.location}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {currentDelivery.location}
              </span>
            )}
            {currentDelivery.delivery_date && (
              <span className={styles.date}>
                {formatDateShort(currentDelivery.delivery_date)}
              </span>
            )}
          </div>
          <div className={styles.infoRight}>
            <span className={styles.counter}>
              {currentIndex + 1} / {deliveries.length}
            </span>
          </div>
        </div>

        {/* Notes */}
        {currentDelivery.notes && (
          <p className={styles.notes}>{currentDelivery.notes}</p>
        )}
      </div>

      {/* Next Button */}
      {deliveries.length > 1 && (
        <button
          className={`${styles.navButton} ${styles.nextButton}`}
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          aria-label="Next image"
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      )}
    </div>
  )
}