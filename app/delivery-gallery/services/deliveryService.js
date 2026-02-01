import { supabase } from '@/config/supabase'

/**
 * Get all delivery proofs with category
 */
export async function getDeliveryProofs(categoryId = null) {
  try {
    let query = supabase
      .from('delivery_proofs')
      .select(`
        *,
        category:categories(id, name)
      `)
      .order('delivery_date', { ascending: false })

    if (categoryId) {
      query = query.eq('category_id', categoryId)
    }

    const { data, error } = await query

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching delivery proofs:', error)
    return []
  }
}

/**
 * Get all active categories for filter
 */
export async function getCategories() {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('id, name')
      .eq('is_active', true)
      .order('display_order')

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}