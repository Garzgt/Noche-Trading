import Container from '@/components/shared/Container'
import PageTitle from '@/components/shared/PageTitle'
import Breadcrumbs from '@/components/layout/Breadcrumbs'

export const metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for Noche Trading website.',
}

export default function TermsPage() {
  const breadcrumbItems = [
    { label: 'Terms of Service' },
  ]

  return (
    <div style={{ padding: 'var(--spacing-xl) 0' }}>
      <Container>
        <Breadcrumbs items={breadcrumbItems} />
        
        <PageTitle align="center">
          Terms of Service
        </PageTitle>

        <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          <h2>Acceptance of Terms</h2>
          <p>
            By accessing and using the Noche Trading website, you accept and agree to be bound 
            by the terms and provision of this agreement.
          </p>

          <h2>Use License</h2>
          <p>
            Permission is granted to temporarily view the materials on Noche Trading's website 
            for personal, non-commercial transitory viewing only.
          </p>

          <h2>Product Information</h2>
          <p>
            We strive to provide accurate product information, but we do not warrant that product 
            descriptions or other content is accurate, complete, reliable, current, or error-free.
          </p>

          <h2>Pricing and Availability</h2>
          <p>
            All prices are subject to change without notice. Product availability may vary and 
            is subject to confirmation upon inquiry.
          </p>

          <h2>Inquiries and Orders</h2>
          <p>
            This website is for display and inquiry purposes only. All orders and transactions 
            must be confirmed through direct contact with our sales team.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            In no event shall Noche Trading be liable for any damages arising out of the use 
            or inability to use the materials on this website.
          </p>

          <h2>Contact Information</h2>
          <p>
            For questions about these Terms of Service, please contact us through our contact page.
          </p>

          <p style={{ marginTop: 'var(--spacing-xl)', fontSize: '14px', color: 'var(--color-text-muted)' }}>
            Last updated: February 1, 2026
          </p>
        </div>
      </Container>
    </div>
  )
}