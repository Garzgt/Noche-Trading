import Link from 'next/link'
import Image from 'next/image'
import styles from './Hero.module.css'
import Container from '@/components/shared/Container'
import Button from '@/components/ui/Button'
import { siteConfig } from '@/config/site'

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background Image */}
      <div className={styles.imageWrapper}>
        <Image
          src="https://placehold.co/1920x1080/1E40AF/FFFFFF/jpg?text=Noche+Trading"
          alt="Noche Trading - Building Materials"
          fill
          priority
          className={styles.image}
          sizes="100vw"
        />
        <div className={styles.overlay} />
      </div>

      {/* Content */}
      <Container className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Quality Building Materials & Maritime Products
          </h1>
          <p className={styles.subtitle}>
            {siteConfig.description}
          </p>
          <div className={styles.actions}>
            <Link href="/products">
              <Button variant="primary" size="lg">
                Browse Products
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}