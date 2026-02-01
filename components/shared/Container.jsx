import styles from './Container.module.css'
import { cn } from '@/utils/helpers'

export default function Container({ 
  children, 
  size = 'default',
  padding = true,
  className 
}) {
  return (
    <div 
      className={cn(
        styles.container,
        !padding && styles.noPadding,
        className
      )}
      data-size={size}
    >
      {children}
    </div>
  )
}