import { supabase } from '@/config/supabase'

/**
 * Get all products with images and category
 */
export async function getProducts(options = {}) {
  const {
    categoryId = null,
    search = null,
    sortBy = 'created_at',
    sortOrder = 'desc',
    limit = null,
  } = options

  try {
    let query = supabase
      .from('products')
      .select(`
        *,
        category:categories(*),
        images:product_images(*)
      `)
      .eq('categories.is_active', true)

    // Filter by category
    if (categoryId) {
      query = query.eq('category_id', categoryId)
    }

    // Search by name or description
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`)
    }

    // Sort
    query = query.order(sortBy, { ascending: sortOrder === 'asc' })

    // Limit
    if (limit) {
      query = query.limit(limit)
    }

    const { data, error } = await query

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

/**
 * Get single product by ID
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

/**
 * Get all active categories
 */
export async function getCategories() {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('display_order')

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}