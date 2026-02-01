import Container from '@/components/shared/Container'
import Skeleton from '@/components/ui/Skeleton'
import styles from './loading.module.css'

export default function Loading() {
  return (
    <div className={styles.loading}>
      <Container>
        {/* Page Title Skeleton */}
        <div className={styles.header}>
          <Skeleton variant="text" width="200px" height="40px" />
          <Skeleton variant="text" width="300px" height="20px" />
        </div>

        {/* Filters Skeleton */}
        <div className={styles.filters}>
          <Skeleton variant="rectangular" width="100%" height="48px" />
          <div className={styles.chips}>
            <Skeleton variant="rectangular" width="120px" height="36px" />
            <Skeleton variant="rectangular" width="140px" height="36px" />
            <Skeleton variant="rectangular" width="130px" height="36px" />
            <Skeleton variant="rectangular" width="150px" height="36px" />
          </div>
        </div>

        {/* Products Grid Skeleton */}
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className={styles.card}>
              <Skeleton variant="rectangular" width="100%" height="250px" />
              <div className={styles.cardContent}>
                <Skeleton variant="text" width="80%" height="24px" />
                <Skeleton variant="text" width="40%" height="16px" />
                <Skeleton variant="text" width="100%" height="16px" />
                <Skeleton variant="text" width="100%" height="16px" />
                <div className={styles.cardFooter}>
                  <Skeleton variant="text" width="80px" height="28px" />
                  <Skeleton variant="rectangular" width="100px" height="36px" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}