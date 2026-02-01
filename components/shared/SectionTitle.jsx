import styles from './SectionTitle.module.css'
import { cn } from '@/utils/helpers'

export default function SectionTitle({ 
  children, 
  subtitle,
  align = 'left',
  variant = 'default',
  className 
}) {
  return (
    <div 
      className={cn(styles.sectionTitleWrapper, className)}
      data-align={align}
      data-variant={variant}
    >
      <h2 className={styles.title}>{children}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}