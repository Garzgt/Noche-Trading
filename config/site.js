export const siteConfig = {
  name: 'Noche Trading',
  description: 'Leading supplier of metal roofing, cladding, and maritime products in the Philippines.',
  tagline: 'Quality Building Materials & Maritime Products',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nochetrading.com',
  
  // Contact Information
  contact: {
    phone: '+63 XXX XXX XXXX',
    email: 'info@nochetrading.com',
    address: 'Your Address Here, City, Philippines',
    hours: 'Monday - Saturday: 8:00 AM - 5:00 PM',
  },

  // Social Media Links
  social: {
    facebook: 'https://facebook.com/nochetrading',
    instagram: 'https://instagram.com/nochetrading',
    twitter: '',
    linkedin: '',
  },

  // SEO
  keywords: [
    'building materials',
    'metal roofing',
    'cladding',
    'maritime products',
    'construction supplies',
    'Philippines',
  ],

  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    siteName: 'Noche Trading',
  },
}