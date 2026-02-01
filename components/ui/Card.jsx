import styles from './Card.module.css'
import { cn } from '@/utils/helpers'

export default function Card({
  children,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  clickable = false,
  onClick,
  className,
  ...props
}) {
  const Component = clickable || onClick ? 'button' : 'div'

  return (
    <Component
      onClick={onClick}
      className={cn(
        styles.card,
        hoverable && styles.hoverable,
        clickable && styles.clickable,
        className
      )}
      data-variant={variant}
      data-padding={padding}
      {...props}
    >
      {children}
    </Component>
  )
}