import Container from '@/components/shared/Container'
import PageTitle from '@/components/shared/PageTitle'
import Breadcrumbs from '@/components/layout/Breadcrumbs'

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Noche Trading website.',
}

export default function PrivacyPage() {
  const breadcrumbItems = [
    { label: 'Privacy Policy' },
  ]

  return (
    <div style={{ padding: 'var(--spacing-xl) 0' }}>
      <Container>
        <Breadcrumbs items={breadcrumbItems} />
        
        <PageTitle align="center">
          Privacy Policy
        </PageTitle>

        <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          <h2>Information We Collect</h2>
          <p>
            When you contact us through our inquiry forms, we collect information such as your name, 
            email address, phone number, and message content to respond to your inquiries about our 
            building materials and maritime products.
          </p>

          <h2>How We Use Your Information</h2>
          <p>
            We use the information you provide to:
          </p>
          <ul>
            <li>Respond to your product inquiries</li>
            <li>Provide customer service and support</li>
            <li>Improve our website and services</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personal information to third parties 
            without your consent, except as described in this privacy policy.
          </p>

          <h2>Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal information against 
            unauthorized access, alteration, disclosure, or destruction.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us through our 
            contact page or email us directly.
          </p>

          <p style={{ marginTop: 'var(--spacing-xl)', fontSize: '14px', color: 'var(--color-text-muted)' }}>
            Last updated: February 1, 2026
          </p>
        </div>
      </Container>
    </div>
  )
}