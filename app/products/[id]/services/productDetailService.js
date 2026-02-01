import { supabase } from '@/config/supabase'

/**
 * Get single product by ID with all relations
 */
export async function getProductById(id) {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        category:categories(*),
        images:product_images(*)
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

/**
 * Get related products (same category)
 */
export async function getRelatedProducts(categoryId, currentProductId, limit = 4) {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        category:categories(*),
        images:product_images(*)
      `)
      .eq('category_id', categoryId)
      .neq('id', currentProductId)
      .limit(limit)

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching related products:', error)
    return []
  }
}