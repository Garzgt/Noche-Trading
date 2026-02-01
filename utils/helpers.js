import { PLACEHOLDER_IMAGE } from './constants'

/**
 * Generate a slug from a string
 * @param {string} text - The text to slugify
 * @returns {string} Slugified text
 */
export function slugify(text) {
  if (!text) return ''
  
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '')
}

/**
 * Get image URL with fallback
 * @param {string} url - The image URL
 * @param {string} fallback - Fallback image URL
 * @returns {string} Image URL or fallback
 */
export function getImageUrl(url, fallback = PLACEHOLDER_IMAGE) {
  if (!url || url.trim() === '') return fallback
  return url
}

/**
 * Get the first image from product images array
 * @param {Array} images - Array of product images
 * @param {string} fallback - Fallback image URL
 * @returns {string} First image URL or fallback
 */
export function getProductImage(images, fallback = PLACEHOLDER_IMAGE) {
  if (!images || !Array.isArray(images) || images.length === 0) {
    return fallback
  }

  // Sort by display_order and get first
  const sorted = [...images].sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
  return sorted[0]?.image_url || fallback
}

/**
 * Combine class names (filter out falsy values)
 * @param {...string} classes - Class names to combine
 * @returns {string} Combined class names
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait = 300) {
  let timeout

  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }

    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Check if we're on the client side
 * @returns {boolean} True if client side
 */
export function isClient() {
  return typeof window !== 'undefined'
}

/**
 * Check if we're on the server side
 * @returns {boolean} True if server side
 */
export function isServer() {
  return typeof window === 'undefined'
}

/**
 * Get search params as object
 * @param {URLSearchParams} searchParams - URL search params
 * @returns {object} Search params as object
 */
export function getSearchParamsObject(searchParams) {
  const params = {}
  searchParams.forEach((value, key) => {
    params[key] = value
  })
  return params
}

/**
 * Build query string from object
 * @param {object} params - Parameters object
 * @returns {string} Query string
 */
export function buildQueryString(params) {
  const searchParams = new URLSearchParams()
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      searchParams.set(key, value)
    }
  })
  
  const queryString = searchParams.toString()
  return queryString ? `?${queryString}` : ''
}

/**
 * Capitalize first letter
 * @param {string} text - Text to capitalize
 * @returns {string} Capitalized text
 */
export function capitalize(text) {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * Generate random ID
 * @param {number} length - ID length
 * @returns {string} Random ID
 */
export function generateId(length = 8) {
  return Math.random().toString(36).substring(2, 2 + length)
}

/**
 * Wait for specified milliseconds
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} Promise that resolves after wait
 */
export function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Safe JSON parse
 * @param {string} json - JSON string to parse
 * @param {any} fallback - Fallback value if parse fails
 * @returns {any} Parsed JSON or fallback
 */
export function safeJsonParse(json, fallback = null) {
  try {
    return JSON.parse(json)
  } catch {
    return fallback
  }
}

/**
 * Check if object is empty
 * @param {object} obj - Object to check
 * @returns {boolean} True if empty
 */
export function isEmpty(obj) {
  if (!obj) return true
  return Object.keys(obj).length === 0
}

/**
 * Remove undefined/null values from object
 * @param {object} obj - Object to clean
 * @returns {object} Cleaned object
 */
export function cleanObject(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value != null)
  )
}