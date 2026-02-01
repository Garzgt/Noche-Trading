import styles from './PageTitle.module.css'
import { cn } from '@/utils/helpers'

export default function PageTitle({ 
  children, 
  subtitle,
  align = 'left',
  className 
}) {
  return (
    <div 
      className={cn(styles.pageTitleWrapper, className)}
      data-align={align}
    >
      <h1 className={styles.title}>{children}</h1>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}