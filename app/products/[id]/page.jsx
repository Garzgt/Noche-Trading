import { notFound } from 'next/navigation'
import Link from 'next/link'
import styles from './page.module.css'
import Container from '@/components/shared/Container'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import ImageGallery from './components/ImageGallery'
import SpecsList from './components/SpecsList'
import PriceSection from './components/PriceSection'
import InquireButton from './components/InquireButton'
import ProductCard from '../components/ProductCard'
import SectionTitle from '@/components/shared/SectionTitle'
import Badge from '@/components/ui/Badge'
import { getProductById, getRelatedProducts } from './services/productDetailService'
import { STOCK_STATUS_COLORS, STOCK_STATUS_LABELS } from '@/utils/constants'

export const revalidate = 3600

export async function generateMetadata({ params }) {
  const { id } = await params
  const product = await getProductById(id)
  
  if (!product) {
    return {
      title: 'Product Not Found',
    }
  }

  const imageUrl = product.images?.[0]?.image_url || null

  return {
    title: product.name,
    description: product.description || `${product.name} - Noche Trading`,
    openGraph: {
      title: product.name,
      description: product.description,
      images: imageUrl ? [imageUrl] : [],
    },
  }
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  const relatedProducts = product.category_id 
    ? await getRelatedProducts(product.category_id, product.id)
    : []

  const sortedImages = product.images?.sort((a, b) => 
    (a.display_order || 0) - (b.display_order || 0)
  ) || []

  const breadcrumbItems = [
    { label: 'Products', href: '/products' },
  ]

  if (product.category) {
    breadcrumbItems.push({
      label: product.category.name,
      href: `/products/category/${product.category.id}`,
    })
  }

  breadcrumbItems.push({ label: product.name })

  return (
    <div className={styles.page}>
      <Container>
        <Breadcrumbs items={breadcrumbItems} />

        <div className={styles.productDetail}>
          {/* Left Column - Images */}
          <div className={styles.imageSection}>
            <ImageGallery images={sortedImages} productName={product.name} />
          </div>

          {/* Right Column - Details */}
          <div className={styles.detailSection}>
            {product.category && (
              <Link 
                href={`/products/category/${product.category.id}`}
                className={styles.category}
              >
                {product.category.name}
              </Link>
            )}

            <h1 className={styles.title}>{product.name}</h1>

            <div className={styles.meta}>
              {product.sku && (
                <span className={styles.sku}>SKU: {product.sku}</span>
              )}
              {product.stock_status && (
                <Badge 
                  variant={STOCK_STATUS_COLORS[product.stock_status]}
                  size="md"
                >
                  {STOCK_STATUS_LABELS[product.stock_status]}
                </Badge>
              )}
            </div>

            <PriceSection price={product.base_price} />

            {product.description && (
              <div className={styles.description}>
                <h2 className={styles.sectionTitle}>Description</h2>
                <p>{product.description}</p>
              </div>
            )}

            {product.specifications && (
              <div className={styles.specifications}>
                <h2 className={styles.sectionTitle}>Specifications</h2>
                <SpecsList specifications={product.specifications} />
              </div>
            )}

            <InquireButton product={product} />
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className={styles.relatedSection}>
            <SectionTitle align="center">
              Related Products
            </SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  )
}