'use client'

import styles from './CategoryFilter.module.css'
import { cn } from '@/utils/helpers'

export default function CategoryFilter({ categories, selected, onSelect, counts = {} }) {
  const totalCount = Object.values(counts).reduce((sum, count) => sum + count, 0)

  return (
    <div className={styles.filter}>
      <button
        onClick={() => onSelect(null)}
        className={cn(
          styles.chip,
          !selected && styles.chipActive
        )}
      >
        All
        <span className={styles.count}>{totalCount}</span>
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
          {counts[category.id] > 0 && (
            <span className={styles.count}>{counts[category.id]}</span>
          )}
        </button>
      ))}
    </div>
  )
}