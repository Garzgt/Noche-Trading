import { FORM_LIMITS } from './constants'

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
export function isValidEmail(email) {
  if (!email) return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate Philippine phone number
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid
 */
export function isValidPhone(phone) {
  if (!phone) return false
  
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '')
  
  // Check for valid Philippine phone formats
  // 09XXXXXXXXX (11 digits)
  // 639XXXXXXXXX (12 digits)
  if (cleaned.length === 11 && cleaned.startsWith('09')) return true
  if (cleaned.length === 12 && cleaned.startsWith('639')) return true
  
  return false
}

/**
 * Validate required field
 * @param {string} value - Value to validate
 * @returns {boolean} True if not empty
 */
export function isRequired(value) {
  if (value === null || value === undefined) return false
  return value.toString().trim().length > 0
}

/**
 * Validate minimum length
 * @param {string} value - Value to validate
 * @param {number} min - Minimum length
 * @returns {boolean} True if valid
 */
export function minLength(value, min) {
  if (!value) return false
  return value.toString().trim().length >= min
}

/**
 * Validate maximum length
 * @param {string} value - Value to validate
 * @param {number} max - Maximum length
 * @returns {boolean} True if valid
 */
export function maxLength(value, max) {
  if (!value) return true
  return value.toString().trim().length <= max
}

/**
 * Validate contact form
 * @param {object} data - Form data
 * @returns {object} Validation result { isValid, errors }
 */
export function validateContactForm(data) {
  const errors = {}

  // Name validation
  if (!isRequired(data.name)) {
    errors.name = 'Name is required'
  } else if (!minLength(data.name, FORM_LIMITS.NAME_MIN)) {
    errors.name = `Name must be at least ${FORM_LIMITS.NAME_MIN} characters`
  } else if (!maxLength(data.name, FORM_LIMITS.NAME_MAX)) {
    errors.name = `Name must be less than ${FORM_LIMITS.NAME_MAX} characters`
  }

  // Email validation
  if (!isRequired(data.email)) {
    errors.email = 'Email is required'
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address'
  } else if (!maxLength(data.email, FORM_LIMITS.EMAIL_MAX)) {
    errors.email = `Email must be less than ${FORM_LIMITS.EMAIL_MAX} characters`
  }

  // Phone validation (optional but must be valid if provided)
  if (data.phone && !isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid Philippine phone number'
  }

  // Subject validation
  if (!isRequired(data.subject)) {
    errors.subject = 'Subject is required'
  } else if (!minLength(data.subject, FORM_LIMITS.SUBJECT_MIN)) {
    errors.subject = `Subject must be at least ${FORM_LIMITS.SUBJECT_MIN} characters`
  } else if (!maxLength(data.subject, FORM_LIMITS.SUBJECT_MAX)) {
    errors.subject = `Subject must be less than ${FORM_LIMITS.SUBJECT_MAX} characters`
  }

  // Message validation
  if (!isRequired(data.message)) {
    errors.message = 'Message is required'
  } else if (!minLength(data.message, FORM_LIMITS.MESSAGE_MIN)) {
    errors.message = `Message must be at least ${FORM_LIMITS.MESSAGE_MIN} characters`
  } else if (!maxLength(data.message, FORM_LIMITS.MESSAGE_MAX)) {
    errors.message = `Message must be less than ${FORM_LIMITS.MESSAGE_MAX} characters`
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Validate inquiry form (with optional product)
 * @param {object} data - Form data
 * @returns {object} Validation result { isValid, errors }
 */
export function validateInquiryForm(data) {
  return validateContactForm(data)
}

/**
 * Get error message for field
 * @param {object} errors - Errors object
 * @param {string} field - Field name
 * @returns {string|null} Error message or null
 */
export function getFieldError(errors, field) {
  return errors && errors[field] ? errors[field] : null
}

/**
 * Check if field has error
 * @param {object} errors - Errors object
 * @param {string} field - Field name
 * @returns {boolean} True if field has error
 */
export function hasFieldError(errors, field) {
  return !!(errors && errors[field])
}

/**
 * Sanitize input (basic XSS prevention)
 * @param {string} input - Input to sanitize
 * @returns {string} Sanitized input
 */
export function sanitizeInput(input) {
  if (!input) return ''
  
  return input
    .toString()
    .trim()
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}