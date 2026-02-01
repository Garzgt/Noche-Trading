import styles from './SpecsList.module.css'

export default function SpecsList({ specifications }) {
  if (!specifications || typeof specifications !== 'object') {
    return null
  }

  const specs = Object.entries(specifications).filter(([key, value]) => value)

  if (specs.length === 0) {
    return null
  }

  return (
    <dl className={styles.specsList}>
      {specs.map(([key, value]) => (
        <div key={key} className={styles.specItem}>
          <dt className={styles.specLabel}>
            {formatLabel(key)}
          </dt>
          <dd className={styles.specValue}>
            {formatValue(value)}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function formatLabel(key) {
  return key
    .replace(/_/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim()
}

function formatValue(value) {
  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No'
  }
  if (Array.isArray(value)) {
    return value.join(', ')
  }
  if (typeof value === 'object') {
    return JSON.stringify(value)
  }
  return String(value)
}