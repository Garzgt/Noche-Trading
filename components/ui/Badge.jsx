import styles from './Badge.module.css'
import { cn } from '@/utils/helpers'

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  className,
  ...props
}) {
  return (
    <span
      className={cn(styles.badge, className)}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      {children}
    </span>
  )
}