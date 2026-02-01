import styles from './Textarea.module.css'
import { cn } from '@/utils/helpers'

export default function Textarea({
  label,
  name,
  id,
  value,
  placeholder,
  rows = 4,
  error,
  helperText,
  required = false,
  disabled = false,
  onChange,
  onBlur,
  className,
  ...props
}) {
  const textareaId = id || name

  return (
    <div className={cn(styles.textareaGroup, className)}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <textarea
        id={textareaId}
        name={name}
        value={value}
        placeholder={placeholder}
        rows={rows}
        required={required}
        disabled={disabled}
        onChange={onChange}
        onBlur={onBlur}
        className={cn(
          styles.textarea,
          error && styles.textareaError
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
        {...props}
      />

      {error && (
        <span id={`${textareaId}-error`} className={styles.error}>
          {error}
        </span>
      )}

      {!error && helperText && (
        <span id={`${textareaId}-helper`} className={styles.helper}>
          {helperText}
        </span>
      )}
    </div>
  )
}