import styles from './Button.module.css'
import { cn } from '@/utils/helpers'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  className,
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        styles.button,
        fullWidth && styles.fullWidth,
        className
      )}
      data-variant={variant}
      data-size={size}
      data-loading={loading}
      {...props}
    >
      {loading ? (
        <>
          <span className={styles.spinner}></span>
          <span>{children}</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}