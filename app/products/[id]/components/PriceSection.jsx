import styles from './PriceSection.module.css'
import { formatPrice } from '@/utils/formatters'

export default function PriceSection({ price }) {
  return (
    <div className={styles.priceSection}>
      <span className={styles.label}>Price</span>
      <span className={styles.price}>
        {formatPrice(price)}
      </span>
      <p className={styles.note}>
        * Prices may vary. Contact us for bulk orders and current pricing.
      </p>
    </div>
  )
}