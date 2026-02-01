import Link from 'next/link'
import Image from 'next/image'
import styles from './DeliveryShowcase.module.css'
import Container from '@/components/shared/Container'
import SectionTitle from '@/components/shared/SectionTitle'
import Button from '@/components/ui/Button'
import { formatDateShort } from '@/utils/formatters'
import { getImageUrl } from '@/utils/helpers'

export default function DeliveryShowcase({ deliveries = [] }) {
  if (!deliveries || deliveries.length === 0) {
    return null
  }

  return (
    <section className={styles.section}>
      <Container>
        <SectionTitle 
          align="center"
          variant="underline"
          subtitle="See our recent deliveries across the Philippines"
        >
          Delivery Showcase
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deliveries.map((delivery) => (
            <div key={delivery.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={getImageUrl(delivery.image_url)}
                  alt={delivery.location || 'Delivery'}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className={styles.content}>
                {delivery.category && (
                  <span className={styles.category}>
                    {delivery.category.name}
                  </span>
                )}
                {delivery.location && (
                  <div className={styles.location}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{delivery.location}</span>
                  </div>
                )}
                {delivery.delivery_date && (
                  <div className={styles.date}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>{formatDateShort(delivery.delivery_date)}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewAll}>
          <Link href="/delivery-gallery">
            <Button variant="outline" size="lg">
              View All Deliveries
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}