import Link from 'next/link'
import Image from 'next/image'
import styles from './FeaturedProducts.module.css'
import Container from '@/components/shared/Container'
import SectionTitle from '@/components/shared/SectionTitle'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { formatPrice } from '@/utils/formatters'
import { getProductImage } from '@/utils/helpers'
import { STOCK_STATUS_COLORS, STOCK_STATUS_LABELS } from '@/utils/constants'

export default function FeaturedProducts({ products = [] }) {
  if (!products || products.length === 0) {
    return null
  }

  return (
    <section className={styles.section}>
      <Container>
        <SectionTitle 
          align="center"
          variant="underline"
          subtitle="Check out our latest and most popular products"
        >
          Featured Products
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className={styles.productCard}>
              <Link href={`/products/${product.id}`}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={getProductImage(product.images)}
                    alt={product.name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {product.stock_status && (
                    <div className={styles.badge}>
                      <Badge 
                        variant={STOCK_STATUS_COLORS[product.stock_status]}
                        size="sm"
                      >
                        {STOCK_STATUS_LABELS[product.stock_status]}
                      </Badge>
                    </div>
                  )}
                </div>
              </Link>

              <div className={styles.content}>
                <Link href={`/products/${product.id}`}>
                  <h3 className={styles.title}>{product.name}</h3>
                </Link>
                
                {product.description && (
                  <p className={styles.description}>{product.description}</p>
                )}

                <div className={styles.footer}>
                  <span className={styles.price}>
                    {formatPrice(product.base_price)}
                  </span>
                  <Link href={`/products/${product.id}`}>
                    <Button variant="primary" size="sm">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewAll}>
          <Link href="/products">
            <Button variant="outline" size="lg">
              View All Products
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}