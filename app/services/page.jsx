import styles from './page.module.css'
import Container from '@/components/shared/Container'
import PageTitle from '@/components/shared/PageTitle'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import SectionTitle from '@/components/shared/SectionTitle'
import ServiceCard from './components/ServiceCard'
import CTASection from '@/components/home/CTASection'

export const metadata = {
  title: 'Services',
  description: 'Explore our services including product supply, delivery, installation support, and custom orders for building materials and maritime products.',
}

const services = [
  {
    id: 1,
    title: 'Product Supply',
    description: 'We offer a comprehensive range of high-quality building materials and maritime products. From metal roofing and cladding to marine accessories, we have everything you need for your projects.',
    icon: 'supply',
    features: [
      'Wide selection of products',
      'Premium quality materials',
      'Competitive wholesale pricing',
      'Bulk order discounts',
    ],
  },
  {
    id: 2,
    title: 'Nationwide Delivery',
    description: 'Fast and reliable delivery service across the Philippines. We ensure your orders arrive safely and on time, no matter where you are located.',
    icon: 'delivery',
    features: [
      'Delivery to all major regions',
      'Real-time order tracking',
      'Secure packaging',
      'Flexible scheduling',
    ],
  },
  {
    id: 3,
    title: 'Technical Consultation',
    description: 'Our expert team provides technical advice and consultation to help you choose the right products for your specific requirements and applications.',
    icon: 'consultation',
    features: [
      'Product recommendations',
      'Project planning assistance',
      'Material specifications',
      'Application guidance',
    ],
  },
  {
    id: 4,
    title: 'Custom Orders',
    description: 'Need something specific? We can source and supply custom products tailored to your unique project requirements and specifications.',
    icon: 'custom',
    features: [
      'Special product sourcing',
      'Custom dimensions',
      'Bulk manufacturing',
      'Special color options',
    ],
  },
  {
    id: 5,
    title: 'After-Sales Support',
    description: 'Our relationship doesn\'t end at delivery. We provide ongoing support to ensure your complete satisfaction with our products and services.',
    icon: 'support',
    features: [
      'Product warranty support',
      'Technical assistance',
      'Replacement services',
      'Customer feedback handling',
    ],
  },
  {
    id: 6,
    title: 'B2B Partnerships',
    description: 'We offer special partnership programs for contractors, builders, and businesses. Enjoy exclusive benefits and priority services.',
    icon: 'partnership',
    features: [
      'Exclusive pricing tiers',
      'Priority order processing',
      'Dedicated account manager',
      'Credit terms available',
    ],
  },
]

const processSteps = [
  {
    step: 1,
    title: 'Inquiry',
    description: 'Contact us with your requirements via phone, email, or our online form.',
  },
  {
    step: 2,
    title: 'Quotation',
    description: 'Receive a detailed quote with pricing and availability information.',
  },
  {
    step: 3,
    title: 'Order Confirmation',
    description: 'Confirm your order and arrange payment terms.',
  },
  {
    step: 4,
    title: 'Delivery',
    description: 'We deliver your products safely to your specified location.',
  },
]

export default function ServicesPage() {
  const breadcrumbItems = [
    { label: 'Services' },
  ]

  return (
    <div className={styles.page}>
      <Container>
        <Breadcrumbs items={breadcrumbItems} />

        <PageTitle
          align="center"
          subtitle="Comprehensive solutions for your building and maritime needs"
        >
          Our Services
        </PageTitle>

        {/* Services Grid */}
        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* How It Works */}
        <section className={styles.processSection}>
          <SectionTitle align="center" variant="underline">
            How It Works
          </SectionTitle>

          <div className={styles.processSteps}>
            {processSteps.map((item, index) => (
              <div key={item.step} className={styles.processStep}>
                <div className={styles.stepNumber}>{item.step}</div>
                <div className={styles.stepContent}>
                  <h3 className={styles.stepTitle}>{item.title}</h3>
                  <p className={styles.stepDescription}>{item.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className={styles.stepArrow}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </Container>

      {/* CTA Section */}
      <CTASection />
    </div>
  )
}