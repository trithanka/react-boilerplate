// ===========================================
// String Utilities
// ===========================================

/**
 * Generate random string
 */
export const generateRandomString = (length = 8): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Generate UUID v4
 */
export const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

/**
 * Convert string to kebab-case
 */
export const toKebabCase = (str: string): string => {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
}

/**
 * Convert string to camelCase
 */
export const toCamelCase = (str: string): string => {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return index === 0 ? word.toLowerCase() : word.toUpperCase()
    })
    .replace(/\s+/g, '')
}

/**
 * Convert string to PascalCase
 */
export const toPascalCase = (str: string): string => {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => {
      return word.toUpperCase()
    })
    .replace(/\s+/g, '')
}

/**
 * Convert string to snake_case
 */
export const toSnakeCase = (str: string): string => {
  return str
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/[\s-]+/g, '_')
    .toLowerCase()
}

/**
 * Capitalize first letter
 */
export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

/**
 * Capitalize each word
 */
export const capitalizeWords = (str: string): string => {
  return str.replace(/\w\S*/g, (txt) => {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  })
}

/**
 * Remove extra spaces
 */
export const removeExtraSpaces = (str: string): string => {
  return str.replace(/\s+/g, ' ').trim()
}

/**
 * Remove all spaces
 */
export const removeAllSpaces = (str: string): string => {
  return str.replace(/\s/g, '')
}

/**
 * Truncate string
 */
export const truncate = (str: string, length: number, suffix = '...'): string => {
  if (str.length <= length) return str
  return str.slice(0, length - suffix.length) + suffix
}

/**
 * Truncate words
 */
export const truncateWords = (str: string, wordCount: number, suffix = '...'): string => {
  const words = str.split(' ')
  if (words.length <= wordCount) return str
  return words.slice(0, wordCount).join(' ') + suffix
}

/**
 * Strip HTML tags
 */
export const stripHtml = (str: string): string => {
  return str.replace(/<[^>]*>/g, '')
}

/**
 * Escape HTML
 */
export const escapeHtml = (str: string): string => {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }
  return str.replace(/[&<>"']/g, (m) => map[m])
}

/**
 * Unescape HTML
 */
export const unescapeHtml = (str: string): string => {
  const map: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#039;': "'"
  }
  return str.replace(/&(amp|lt|gt|quot|#039);/g, (m) => map[m])
}

/**
 * Check if string is empty
 */
export const isEmpty = (str: string): boolean => {
  return str.trim().length === 0
}

/**
 * Check if string is not empty
 */
export const isNotEmpty = (str: string): boolean => {
  return str.trim().length > 0
}

/**
 * Count words
 */
export const countWords = (str: string): number => {
  return str.trim().split(/\s+/).filter(word => word.length > 0).length
}

/**
 * Count characters
 */
export const countCharacters = (str: string): number => {
  return str.length
}

/**
 * Count characters without spaces
 */
export const countCharactersNoSpaces = (str: string): number => {
  return str.replace(/\s/g, '').length
}

/**
 * Reverse string
 */
export const reverse = (str: string): string => {
  return str.split('').reverse().join('')
}

/**
 * Check if string is palindrome
 */
export const isPalindrome = (str: string): boolean => {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '')
  return cleaned === reverse(cleaned)
}

/**
 * Generate initials
 */
export const getInitials = (name: string, maxLength = 2): string => {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .slice(0, maxLength)
}

/**
 * Mask string (for sensitive data)
 */
export const maskString = (str: string, visibleChars = 4, maskChar = '*'): string => {
  if (str.length <= visibleChars) return str
  const visible = str.slice(-visibleChars)
  const masked = maskChar.repeat(str.length - visibleChars)
  return masked + visible
}

/**
 * Mask email
 */
export const maskEmail = (email: string): string => {
  const [local, domain] = email.split('@')
  if (local.length <= 2) return email
  const maskedLocal = local.charAt(0) + '*'.repeat(local.length - 2) + local.slice(-1)
  return `${maskedLocal}@${domain}`
}

/**
 * Mask phone number
 */
export const maskPhone = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length < 4) return phone
  const visible = cleaned.slice(-4)
  const masked = '*'.repeat(cleaned.length - 4)
  return masked + visible
}
