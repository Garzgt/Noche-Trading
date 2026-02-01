// Stock Status
export const STOCK_STATUS = {
  IN_STOCK: 'in_stock',
  LOW_STOCK: 'low_stock',
  OUT_OF_STOCK: 'out_of_stock',
}

export const STOCK_STATUS_LABELS = {
  [STOCK_STATUS.IN_STOCK]: 'In Stock',
  [STOCK_STATUS.LOW_STOCK]: 'Low Stock',
  [STOCK_STATUS.OUT_OF_STOCK]: 'Out of Stock',
}

export const STOCK_STATUS_COLORS = {
  [STOCK_STATUS.IN_STOCK]: 'success',
  [STOCK_STATUS.LOW_STOCK]: 'warning',
  [STOCK_STATUS.OUT_OF_STOCK]: 'error',
}

// Inquiry Status
export const INQUIRY_STATUS = {
  NEW: 'new',
  READ: 'read',
  REPLIED: 'replied',
}

// Pagination
export const ITEMS_PER_PAGE = 12
export const DELIVERY_PROOFS_PER_PAGE = 9

// Image Placeholders
export const PLACEHOLDER_IMAGE = 'https://placehold.co/600x600/E2E8F0/94A3B8/png?text=No+Image'
export const PLACEHOLDER_PRODUCT = 'https://placehold.co/800x600/E2E8F0/94A3B8/png?text=Product'
export const PLACEHOLDER_CATEGORY = 'https://placehold.co/600x400/E2E8F0/94A3B8/png?text=Category'

// Revalidation Times (in seconds)
export const REVALIDATE_TIME = {
  PRODUCTS: 3600,        // 1 hour
  CATEGORIES: 3600,      // 1 hour
  DELIVERY_PROOFS: 1800, // 30 minutes~
  HOME: 1800,            // 30 minutes
}

// Form Limits
export const FORM_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 100,
  EMAIL_MAX: 255,
  PHONE_MIN: 10,
  PHONE_MAX: 15,
  SUBJECT_MIN: 5,
  SUBJECT_MAX: 200,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 2000,
}

// Sort Options
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'name_asc', label: 'Name (A-Z)' },
  { value: 'name_desc', label: 'Name (Z-A)' },
  { value: 'price_asc', label: 'Price (Low to High)' },
  { value: 'price_desc', label: 'Price (High to Low)' },
]

// Breakpoints (match Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  XXL: 1536,
}