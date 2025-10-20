// ===========================================
// Validation Utilities
// ===========================================

/**
 * Email validation
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Password validation
 */
export const isValidPassword = (password: string): {
  isValid: boolean
  errors: string[]
} => {
  const errors: string[] = []
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number')
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Phone number validation
 */
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/\D/g, ''))
}

/**
 * URL validation
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Credit card validation (Luhn algorithm)
 */
export const isValidCreditCard = (cardNumber: string): boolean => {
  const cleaned = cardNumber.replace(/\D/g, '')
  
  if (cleaned.length < 13 || cleaned.length > 19) {
    return false
  }
  
  let sum = 0
  let isEven = false
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i])
    
    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }
    
    sum += digit
    isEven = !isEven
  }
  
  return sum % 10 === 0
}

/**
 * Required field validation
 */
export const isRequired = (value: any): boolean => {
  if (typeof value === 'string') {
    return value.trim().length > 0
  }
  if (Array.isArray(value)) {
    return value.length > 0
  }
  return value !== null && value !== undefined
}

/**
 * Min length validation
 */
export const hasMinLength = (value: string, minLength: number): boolean => {
  return value.length >= minLength
}

/**
 * Max length validation
 */
export const hasMaxLength = (value: string, maxLength: number): boolean => {
  return value.length <= maxLength
}

/**
 * Range validation
 */
export const isInRange = (value: number, min: number, max: number): boolean => {
  return value >= min && value <= max
}

/**
 * Pattern validation
 */
export const matchesPattern = (value: string, pattern: RegExp): boolean => {
  return pattern.test(value)
}

/**
 * Form validation helper
 */
export const validateForm = <T extends Record<string, any>>(
  data: T,
  rules: Record<keyof T, Array<(value: any) => string | null>>
): Record<keyof T, string> => {
  const errors = {} as Record<keyof T, string>
  
  Object.keys(rules).forEach(key => {
    const fieldKey = key as keyof T
    const fieldRules = rules[fieldKey]
    const fieldValue = data[fieldKey]
    
    for (const rule of fieldRules) {
      const error = rule(fieldValue)
      if (error) {
        errors[fieldKey] = error
        break
      }
    }
  })
  
  return errors
}

/**
 * Common validation rules
 */
export const validationRules = {
  required: (message = 'This field is required') => (value: any) => 
    isRequired(value) ? null : message,
  
  email: (message = 'Please enter a valid email') => (value: string) => 
    isValidEmail(value) ? null : message,
  
  minLength: (min: number, message?: string) => (value: string) => 
    hasMinLength(value, min) ? null : (message || `Must be at least ${min} characters`),
  
  maxLength: (max: number, message?: string) => (value: string) => 
    hasMaxLength(value, max) ? null : (message || `Must be no more than ${max} characters`),
  
  pattern: (pattern: RegExp, message: string) => (value: string) => 
    matchesPattern(value, pattern) ? null : message,
  
  range: (min: number, max: number, message?: string) => (value: number) => 
    isInRange(value, min, max) ? null : (message || `Must be between ${min} and ${max}`),
}
