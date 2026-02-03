'use client'

import { useEffect, useState } from 'react'
import styles from './RealtimeStatus.module.css'

export default function RealtimeStatus({ isConnected, lastUpdate, retryCount = 0, error }) {
  const [showStatus, setShowStatus] = useState(false)

  useEffect(() => {
    // Show status in development, when connection issues occur, or when retrying
    const isDev = process.env.NODE_ENV === 'development'
    setShowStatus(isDev || !isConnected || retryCount > 0 || error)
  }, [isConnected, retryCount, error])

  if (!showStatus) return null

  return (
    <div className={`${styles.status} ${isConnected ? styles.connected : styles.disconnected}`}>
      <div className={styles.indicator}>
        <span className={styles.dot}></span>
        {error ? 'Real-time Error' : (isConnected ? 'Real-time Connected' : 'Real-time Disconnected')}
        {retryCount > 0 && (
          <span className={styles.retry}>
            (Retry {retryCount})
          </span>
        )}
      </div>
      {lastUpdate && (
        <div className={styles.timestamp}>
          Last update: {new Date(lastUpdate).toLocaleTimeString()}
        </div>
      )}
    </div>
  )
}