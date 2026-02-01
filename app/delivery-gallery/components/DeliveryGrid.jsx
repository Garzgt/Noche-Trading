import DeliveryCard from './DeliveryCard'
import styles from './DeliveryGrid.module.css'

export default function DeliveryGrid({ deliveries, onImageClick }) {
  return (
    <div className={styles.grid}>
      {deliveries.map((delivery, index) => (
        <DeliveryCard
          key={delivery.id}
          delivery={delivery}
          onClick={() => onImageClick(index)}
        />
      ))}
    </div>
  )
}