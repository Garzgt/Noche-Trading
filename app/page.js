import Hero from '@/components/home/Hero'
import FeaturedCategories from '@/components/home/FeaturedCategories'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import DeliveryShowcase from '@/components/home/DeliveryShowcase'
import AboutSection from '@/components/home/AboutSection'
import CTASection from '@/components/home/CTASection'
import { supabase } from '@/config/supabase'

// Revalidate every 30 minutes
export const revalidate = 1800

export const metadata = {
  title: 'Home',
  description: 'Quality building materials and maritime products in the Philippines. Browse our products, view delivery proofs, and contact us today.',
}

async function getFeaturedCategories() {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('display_order')
      .limit(4)

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

async function getFeaturedProducts() {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        category:categories(*),
        images:product_images(*)
      `)
      .eq('categories.is_active', true)
      .order('created_at', { ascending: false })
      .limit(8)

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

async function getRecentDeliveries() {
  try {
    const { data, error } = await supabase
      .from('delivery_proofs')
      .select(`
        *,
        category:categories(id, name)
      `)
      .order('delivery_date', { ascending: false })
      .limit(6)

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching deliveries:', error)
    return []
  }
}

export default async function HomePage() {
  // Fetch all data in parallel
  const [categories, products, deliveries] = await Promise.all([
    getFeaturedCategories(),
    getFeaturedProducts(),
    getRecentDeliveries(),
  ])

  return (
    <>
      <Hero />
      <FeaturedCategories categories={categories} />
      <FeaturedProducts products={products} />
      <DeliveryShowcase deliveries={deliveries} />
      <AboutSection />
      <CTASection />
    </>
  )
}