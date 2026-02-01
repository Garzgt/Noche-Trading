import styles from './LoadingSpinner.module.css'
import { cn } from '@/utils/helpers'

export default function LoadingSpinner({
  size = 'md',
  color = 'primary',
  className,
}) {
  return (
    <div
      className={cn(styles.spinner, className)}
      data-size={size}
      data-color={color}
      role="status"
      aria-label="Loading"
    >
      <div className={styles.spinnerCircle}></div>
    </div>
  )
}