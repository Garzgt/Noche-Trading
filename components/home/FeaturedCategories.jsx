import Link from 'next/link'
import Image from 'next/image'
import styles from './FeaturedCategories.module.css'
import Container from '@/components/shared/Container'
import SectionTitle from '@/components/shared/SectionTitle'
import Card from '@/components/ui/Card'
import { getImageUrl } from '@/utils/helpers'

export default function FeaturedCategories({ categories = [] }) {
  if (!categories || categories.length === 0) {
    return null
  }

  return (
    <section className={styles.section}>
      <Container>
        <SectionTitle 
          align="center" 
          variant="underline"
          subtitle="Explore our range of quality building materials"
        >
          Product Categories
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              href={`/products/category/${category.id}`}
            >
              <Card hoverable padding="none" className={styles.card}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={getImageUrl(category.image_url)}
                    alt={category.name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className={styles.overlay} />
                </div>
                <div className={styles.content}>
                  <h3 className={styles.title}>{category.name}</h3>
                  {category.description && (
                    <p className={styles.description}>{category.description}</p>
                  )}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}