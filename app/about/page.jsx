import styles from './page.module.css'
import Container from '@/components/shared/Container'
import PageTitle from '@/components/shared/PageTitle'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import CompanyHistory from './components/CompanyHistory'
import MissionVision from './components/MissionVision'
import WhyChooseUs from './components/WhyChooseUs'
import CTASection from '@/components/home/CTASection'
import { companyInfo, milestones, values, whyChooseUs } from './services/aboutService'

export const metadata = {
  title: 'About Us',
  description: 'Learn about Noche Trading - your trusted partner for quality building materials and maritime products in the Philippines since 2010.',
}

export default function AboutPage() {
  const breadcrumbItems = [
    { label: 'About Us' },
  ]

  return (
    <div className={styles.page}>
      <Container>
        <Breadcrumbs items={breadcrumbItems} />

        <PageTitle
          align="center"
          subtitle="Your trusted partner for quality building materials and maritime products in the Philippines"
        >
          About Noche Trading
        </PageTitle>

        {/* Company History */}
        <CompanyHistory 
          companyInfo={companyInfo}
          milestones={milestones}
        />

        {/* Mission & Vision */}
        <MissionVision values={values} />

        {/* Why Choose Us */}
        <WhyChooseUs reasons={whyChooseUs} />
      </Container>

      {/* CTA Section */}
      <CTASection />
    </div>
  )
}