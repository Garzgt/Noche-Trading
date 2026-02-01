import { notFound } from 'next/navigation'
import Link from 'next/link'
import styles from './page.module.css'
import Container from '@/components/shared/Container'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import ProductCard from '../../components/ProductCard'
import ProductGrid from '../../components/ProductGrid'
import CategoryHeader from './components/CategoryHeader'
import EmptyState from '@/components/ui/EmptyState'
import Button from '@/components/ui/Button'
import { getCategoryById, getProductsByCategory, getAllCategories } from './services/categoryService'

export const revalidate = 3600

export async function generateMetadata({ params }) {
  const { slug } = await params
  const category = await getCategoryById(slug)
  
  if (!category) {
    return {
      title: 'Category Not Found',
    }
  }

  return {
    title: category.name,
    description: category.description || `Browse ${category.name} products at Noche Trading`,
    openGraph: {
      title: `${category.name} | Noche Trading`,
      description: category.description,
      images: category.image_url ? [category.image_url] : [],
    },
  }
}

export default async function CategoryPage({ params }) {
  const { slug } = await params
  
  const [category, products, allCategories] = await Promise.all([
    getCategoryById(slug),
    getProductsByCategory(slug),
    getAllCategories(),
  ])

  if (!category) {
    notFound()
  }

  const breadcrumbItems = [
    { label: 'Products', href: '/products' },
    { label: category.name },
  ]

  // Other categories for navigation
  const otherCategories = allCategories.filter(c => c.id !== category.id)

  return (
    <div className={styles.page}>
      <Container>
        <Breadcrumbs items={breadcrumbItems} />

        <CategoryHeader category={category} productCount={products.length} />

        {/* Other Categories */}
        {otherCategories.length > 0 && (
          <div className={styles.categoryNav}>
            <Link href="/products">
              <Button variant="outline" size="sm">
                All Products
              </Button>
            </Link>
            {otherCategories.map((cat) => (
              <Link key={cat.id} href={`/products/category/${cat.id}`}>
                <Button variant="ghost" size="sm">
                  {cat.name}
                </Button>
              </Link>
            ))}
          </div>
        )}

        {/* Products */}
        {products.length === 0 ? (
          <EmptyState
            icon={
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            }
            title="No products in this category"
            description="Check back later or browse other categories"
            action={
              <Link href="/products">
                <Button variant="primary">Browse All Products</Button>
              </Link>
            }
          />
        ) : (
          <ProductGrid products={products} />
        )}
      </Container>
    </div>
  )
}