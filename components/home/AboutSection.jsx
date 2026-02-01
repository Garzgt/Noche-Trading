import Link from 'next/link'
import Image from 'next/image'
import styles from './AboutSection.module.css'
import Container from '@/components/shared/Container'
import Button from '@/components/ui/Button'
import { siteConfig } from '@/config/site'

export default function AboutSection() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.grid}>
          {/* Image */}
          <div className={styles.imageWrapper}>
            <Image
              src="https://placehold.co/1200x800/1E3A8A/FFFFFF/jpg?text=About+Us"
              alt="About Noche Trading"
              fill
              className={styles.image}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Content */}
          <div className={styles.content}>
            <span className={styles.label}>About Us</span>
            <h2 className={styles.title}>
              Your Trusted Partner in Building Materials
            </h2>
            <p className={styles.description}>
              {siteConfig.name} has been serving the construction industry in the Philippines 
              with quality building materials and maritime products. We pride ourselves on 
              delivering excellence, reliability, and customer satisfaction.
            </p>
            <ul className={styles.features}>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Premium Quality Products</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Fast & Reliable Delivery</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Competitive Pricing</span>
              </li>
              <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Expert Customer Support</span>
              </li>
            </ul>
            <Link href="/about">
              <Button variant="primary" size="lg">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}