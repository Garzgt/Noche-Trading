import Link from 'next/link'
import styles from './not-found.module.css'
import Container from '@/components/shared/Container'
import Button from '@/components/ui/Button'

export const metadata = {
  title: '404 - Page Not Found',
}

export default function NotFound() {
  return (
    <div className={styles.notFound}>
      <Container size="narrow">
        <div className={styles.content}>
          {/* 404 Illustration */}
          <div className={styles.illustration}>
            <svg
              width="200"
              height="200"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="100" cy="100" r="80" stroke="var(--color-primary-soft)" strokeWidth="4" />
              <text
                x="100"
                y="110"
                fontSize="60"
                fontWeight="700"
                fill="var(--color-primary-main)"
                textAnchor="middle"
              >
                404
              </text>
            </svg>
          </div>

          {/* Content */}
          <h1 className={styles.title}>Page Not Found</h1>
          <p className={styles.description}>
            Sorry, we couldn't find the page you're looking for. 
            It might have been removed, had its name changed, or is temporarily unavailable.
          </p>

          {/* Actions */}
          <div className={styles.actions}>
            <Link href="/">
              <Button variant="primary" size="lg">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                Back to Home
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="outline" size="lg">
                Browse Products
              </Button>
            </Link>
          </div>

          {/* Quick Links */}
          <div className={styles.quickLinks}>
            <h3 className={styles.quickLinksTitle}>Quick Links</h3>
            <ul className={styles.linkList}>
              <li>
                <Link href="/about" className={styles.link}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className={styles.link}>
                  Products
                </Link>
              </li>
              <li>
                <Link href="/delivery-gallery" className={styles.link}>
                  Delivery Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.link}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </div>
  )
}