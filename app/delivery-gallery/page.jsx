import styles from './page.module.css'
import Container from '@/components/shared/Container'
import PageTitle from '@/components/shared/PageTitle'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import DeliveryGalleryClient from './DeliveryGalleryClient'
import { getDeliveryProofs, getCategories } from './services/deliveryService'

export const revalidate = 1800 // 30 minutes

export const metadata = {
  title: 'Delivery Gallery',
  description: 'View our successful deliveries across the Philippines. See proof of our reliable delivery service for building materials and maritime products.',
}

export default async function DeliveryGalleryPage() {
  const [deliveries, categories] = await Promise.all([
    getDeliveryProofs(),
    getCategories(),
  ])

  const breadcrumbItems = [
    { label: 'Delivery Gallery' },
  ]

  return (
    <div className={styles.page}>
      <Container>
        <Breadcrumbs items={breadcrumbItems} />

        <PageTitle
          align="center"
          subtitle="See our successful deliveries across the Philippines"
        >
          Delivery Gallery
        </PageTitle>

        <DeliveryGalleryClient
          initialDeliveries={deliveries}
          categories={categories}
        />
      </Container>
    </div>
  )
}