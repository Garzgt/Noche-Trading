import Link from 'next/link'
import styles from './Logo.module.css'
import { cn } from '@/utils/helpers'

export default function Logo({ 
  variant = 'default',
  size = 'md',
  href = '/',
  className 
}) {
  return (
    <Link 
      href={href} 
      className={cn(styles.logo, className)}
      data-variant={variant}
      data-size={size}
    >
      <span className={styles.text}>NOCHE</span>
      <span className={styles.accent}>TRADING</span>
    </Link>
  )
}