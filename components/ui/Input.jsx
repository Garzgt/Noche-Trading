import styles from './Input.module.css'
import { cn } from '@/utils/helpers'

export default function Input({
  label,
  type = 'text',
  name,
  id,
  value,
  placeholder,
  error,
  helperText,
  required = false,
  disabled = false,
  onChange,
  onBlur,
  className,
  ...props
}) {
  const inputId = id || name

  return (
    <div className={cn(styles.inputGroup, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <input
        type={type}
        id={inputId}
        name={name}
        value={value}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        onChange={onChange}
        onBlur={onBlur}
        className={cn(
          styles.input,
          error && styles.inputError
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
        {...props}
      />

      {error && (
        <span id={`${inputId}-error`} className={styles.error}>
          {error}
        </span>
      )}

      {!error && helperText && (
        <span id={`${inputId}-helper`} className={styles.helper}>
          {helperText}
        </span>
      )}
    </div>
  )
}