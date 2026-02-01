import styles from './Skeleton.module.css'
import { cn } from '@/utils/helpers'

export default function Skeleton({
  variant = 'rectangular',
  width,
  height,
  className,
  ...props
}) {
  return (
    <div
      className={cn(styles.skeleton, className)}
      data-variant={variant}
      style={{ width, height }}
      {...props}
    />
  )
}