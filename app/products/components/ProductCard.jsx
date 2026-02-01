import Link from 'next/link'
import Image from 'next/image'
import styles from './ProductCard.module.css'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { formatPrice } from '@/utils/formatters'
import { getProductImage } from '@/utils/helpers'
import { STOCK_STATUS_COLORS, STOCK_STATUS_LABELS } from '@/utils/constants'

export default function ProductCard({ product }) {
  const imageUrl = getProductImage(product.images)

  return (
    <div className={styles.card}>
      <Link href={`/products/${product.id}`}>
        <div className={styles.imageWrapper}>
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

        {product.category && (
          <Link 
            href={`/products/category/${product.category.id}`}
            className={styles.category}
          >
            {product.category.name}
          </Link>
        )}

        {product.description && (
          <p className={styles.description}>{product.description}</p>
        )}

        {product.sku && (
          <p className={styles.sku}>SKU: {product.sku}</p>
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
  )
}