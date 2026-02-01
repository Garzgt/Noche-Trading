import styles from './page.module.css'
import Container from '@/components/shared/Container'
import PageTitle from '@/components/shared/PageTitle'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import ContactForm from './components/ContactForm'
import ContactInfo from './components/ContactInfo'
import GoogleMap from './components/GoogleMap'

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Noche Trading. Contact us for inquiries about building materials, maritime products, pricing, and delivery.',
}

export default function ContactPage() {
  const breadcrumbItems = [
    { label: 'Contact Us' },
  ]

  return (
    <div className={styles.page}>
      <Container>
        <Breadcrumbs items={breadcrumbItems} />

        <PageTitle
          align="center"
          subtitle="Have a question or need a quote? We'd love to hear from you."
        >
          Contact Us
        </PageTitle>

        <div className={styles.contactGrid}>
          {/* Contact Form */}
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className={styles.infoSection}>
            <h2 className={styles.sectionTitle}>Contact Information</h2>
            <ContactInfo />
          </div>
        </div>

        {/* Map Section */}
        <div className={styles.mapSection}>
          <h2 className={styles.sectionTitle}>Find Us</h2>
          <GoogleMap />
        </div>
      </Container>
    </div>
  )
}