import { Suspense } from 'react'
import ProductsClient from './ProductsClient'
import Loading from './loading'
import { getProducts, getCategories } from './services/productService'

export const revalidate = 3600

export const metadata = {
  title: 'Products',
  description: 'Browse our complete range of building materials and maritime products.',
}

async function ProductsData() {
  const [initialProducts, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ])

  return (
    <ProductsClient 
      initialProducts={initialProducts}
      categories={categories}
    />
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<Loading />}>
      <ProductsData />
    </Suspense>
  )
}