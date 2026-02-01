'use client'

import styles from './ProductFilter.module.css'
import { cn } from '@/utils/helpers'

export default function ProductFilter({ categories, selected, onSelect }) {
  return (
    <div className={styles.filter}>
      <button
        onClick={() => onSelect(null)}
        className={cn(
          styles.chip,
          !selected && styles.chipActive
        )}
      >
        All Categories
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={cn(
            styles.chip,
            selected === category.id && styles.chipActive
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}