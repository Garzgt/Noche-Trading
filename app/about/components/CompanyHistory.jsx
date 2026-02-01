import Image from 'next/image'
import styles from './CompanyHistory.module.css'
import SectionTitle from '@/components/shared/SectionTitle'
import { siteConfig } from '@/config/site'

export default function CompanyHistory({ companyInfo, milestones }) {
  return (
    <section className={styles.section}>
      {/* Company Overview */}
      <div className={styles.overview}>
        <div className={styles.imageWrapper}>
          <Image
            src="https://placehold.co/800x600/1E40AF/FFFFFF/jpg?text=Noche+Trading"
            alt="Noche Trading Warehouse"
            fill
            className={styles.image}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className={styles.content}>
          <SectionTitle variant="underline">
            Our Story
          </SectionTitle>
          <p className={styles.text}>
            Founded in {companyInfo.founded}, {siteConfig.name} started as a small 
            family business with a vision to provide quality building materials to 
            the growing construction industry in the Philippines.
          </p>
          <p className={styles.text}>
            Over the years, we have grown from a local supplier to a trusted name 
            in the industry, serving contractors, builders, and homeowners across 
            the nation. Our commitment to quality, reliability, and customer 
            satisfaction has been the cornerstone of our success.
          </p>
          <p className={styles.text}>
            Today, we offer a comprehensive range of products including metal roofing, 
            cladding, and maritime products, backed by our dedicated team of {companyInfo.employees} 
            employees ready to serve you.
          </p>

          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{companyInfo.customers}</span>
              <span className={styles.statLabel}>Happy Customers</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{companyInfo.deliveries}</span>
              <span className={styles.statLabel}>Deliveries Made</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{companyInfo.employees}</span>
              <span className={styles.statLabel}>Team Members</span>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className={styles.timeline}>
        <SectionTitle align="center" variant="underline">
          Our Journey
        </SectionTitle>

        <div className={styles.milestones}>
          {milestones.map((milestone, index) => (
            <div key={index} className={styles.milestone}>
              <div className={styles.milestoneYear}>{milestone.year}</div>
              <div className={styles.milestoneContent}>
                <h3 className={styles.milestoneTitle}>{milestone.title}</h3>
                <p className={styles.milestoneDescription}>{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}