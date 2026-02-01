import ProductCard from './ProductCard'
import styles from './ProductGrid.module.css'
import EmptyState from '@/components/ui/EmptyState'

export default function ProductGrid({ products = [] }) {
  if (!products || products.length === 0) {
    return (
      <EmptyState
        icon={
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        }
        title="No products found"
        description="There are no products available at the moment. Please check back later."
      />
    )
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}