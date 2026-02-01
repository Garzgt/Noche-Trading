'use client'

import { useState, useEffect } from 'react'
import styles from './SearchBar.module.css'
import { debounce } from '@/utils/helpers'

export default function SearchBar({ value, onChange, placeholder }) {
  const [localValue, setLocalValue] = useState(value)

  // Debounce search
  useEffect(() => {
    const debouncedChange = debounce(() => {
      onChange(localValue)
    }, 300)

    debouncedChange()
  }, [localValue, onChange])

  return (
    <div className={styles.searchBar}>
      <svg
        className={styles.icon}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        className={styles.input}
      />
      {localValue && (
        <button
          onClick={() => {
            setLocalValue('')
            onChange('')
          }}
          className={styles.clear}
          aria-label="Clear search"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  )
}