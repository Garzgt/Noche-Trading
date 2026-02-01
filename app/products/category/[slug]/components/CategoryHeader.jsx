import Image from 'next/image'
import styles from './CategoryHeader.module.css'
import { getImageUrl } from '@/utils/helpers'

export default function CategoryHeader({ category, productCount }) {
  return (
    <div className={styles.header}>
      {category.image_url && (
        <div className={styles.imageWrapper}>
          <Image
            src={getImageUrl(category.image_url)}
            alt={category.name}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className={styles.overlay} />
        </div>
      )}
      
      <div className={styles.content}>
        <h1 className={styles.title}>{category.name}</h1>
        
        {category.description && (
          <p className={styles.description}>{category.description}</p>
        )}
        
        <p className={styles.count}>
          {productCount} {productCount === 1 ? 'product' : 'products'}
        </p>
      </div>
    </div>
  )
}