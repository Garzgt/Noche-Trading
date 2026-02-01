import Image from 'next/image'
import styles from './DeliveryCard.module.css'
import { formatDateShort } from '@/utils/formatters'
import { getImageUrl } from '@/utils/helpers'

export default function DeliveryCard({ delivery, onClick }) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.imageWrapper}>
        <Image
          src={getImageUrl(delivery.image_url)}
          alt={delivery.location || 'Delivery'}
          fill
          className={styles.image}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className={styles.overlay}>
          <div className={styles.zoomIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="11" y1="8" x2="11" y2="14" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        {delivery.category && (
          <span className={styles.category}>{delivery.category.name}</span>
        )}

        {delivery.location && (
          <div className={styles.location}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{delivery.location}</span>
          </div>
        )}

        {delivery.delivery_date && (
          <div className={styles.date}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{formatDateShort(delivery.delivery_date)}</span>
          </div>
        )}

        {delivery.notes && (
          <p className={styles.notes}>{delivery.notes}</p>
        )}
      </div>
    </div>
  )
}