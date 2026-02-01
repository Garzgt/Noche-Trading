import styles from './GoogleMap.module.css'
import { siteConfig } from '@/config/site'

export default function GoogleMap() {
  // Encode address for Google Maps embed
  const encodedAddress = encodeURIComponent(siteConfig.contact.address)

  return (
    <div className={styles.mapContainer}>
      <iframe
        src={`https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'}&q=${encodedAddress}`}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Noche Trading Location"
      />

      {/* Fallback if no API key */}
      {!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY && (
        <div className={styles.fallback}>
          <div className={styles.fallbackContent}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <h3>Our Location</h3>
            <p>{siteConfig.contact.address}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapLink}
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      )}
    </div>
  )
}