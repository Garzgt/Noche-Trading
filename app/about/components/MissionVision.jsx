import styles from './MissionVision.module.css'
import SectionTitle from '@/components/shared/SectionTitle'
import Card from '@/components/ui/Card'

export default function MissionVision({ values }) {
  return (
    <section className={styles.section}>
      {/* Mission & Vision */}
      <div className={styles.missionVision}>
        <Card className={styles.card} padding="lg">
          <div className={styles.cardIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          </div>
          <h2 className={styles.cardTitle}>Our Mission</h2>
          <p className={styles.cardText}>
            To provide high-quality building materials and maritime products that 
            meet the needs of our customers, while delivering exceptional service 
            and maintaining competitive pricing. We strive to be the preferred 
            partner for construction and maritime projects across the Philippines.
          </p>
        </Card>

        <Card className={styles.card} padding="lg">
          <div className={styles.cardIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <h2 className={styles.cardTitle}>Our Vision</h2>
          <p className={styles.cardText}>
            To become the leading distributor of building materials and maritime 
            products in the Philippines, recognized for our commitment to quality, 
            innovation, and customer satisfaction. We aim to contribute to the 
            growth of the construction industry through reliable supply and service.
          </p>
        </Card>
      </div>

      {/* Core Values */}
      <div className={styles.values}>
        <SectionTitle align="center" variant="underline">
          Our Core Values
        </SectionTitle>

        <div className={styles.valuesGrid}>
          {values.map((value, index) => (
            <div key={index} className={styles.valueCard}>
              <div className={styles.valueIcon}>
                {getValueIcon(value.icon)}
              </div>
              <h3 className={styles.valueTitle}>{value.title}</h3>
              <p className={styles.valueDescription}>{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function getValueIcon(icon) {
  const icons = {
    quality: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    reliability: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    integrity: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    customer: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  }

  return icons[icon] || icons.quality
}