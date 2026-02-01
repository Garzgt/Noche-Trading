'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './ImageGallery.module.css'
import { getImageUrl } from '@/utils/helpers'
import { cn } from '@/utils/helpers'

export default function ImageGallery({ images = [], productName }) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className={styles.gallery}>
        <div className={styles.mainImage}>
          <Image
            src={getImageUrl(null)}
            alt={productName}
            fill
            className={styles.image}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    )
  }

  return (
    <div className={styles.gallery}>
      {/* Main Image */}
      <div className={styles.mainImage}>
        <Image
          src={getImageUrl(images[selectedIndex]?.image_url)}
          alt={`${productName} - Image ${selectedIndex + 1}`}
          fill
          className={styles.image}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={selectedIndex === 0}
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <button
              key={image.id || index}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                styles.thumbnail,
                selectedIndex === index && styles.thumbnailActive
              )}
            >
              <Image
                src={getImageUrl(image.image_url)}
                alt={`${productName} - Thumbnail ${index + 1}`}
                fill
                className={styles.thumbnailImage}
                sizes="100px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}