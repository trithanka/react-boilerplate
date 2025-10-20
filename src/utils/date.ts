// ===========================================
// Date Utilities
// ===========================================

/**
 * Format date to string
 */
export const formatDate = (
  date: Date | string | number,
  format: 'short' | 'medium' | 'long' | 'full' | string = 'medium',
  locale = 'en-US'
): string => {
  const dateObj = new Date(date)
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Date'
  }
  
  const options: Intl.DateTimeFormatOptions = {
    short: { month: 'short', day: 'numeric', year: 'numeric' },
    medium: { month: 'short', day: 'numeric', year: 'numeric' },
    long: { month: 'long', day: 'numeric', year: 'numeric' },
    full: { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
  }
  
  if (format in options) {
    return dateObj.toLocaleDateString(locale, options[format as keyof typeof options])
  }
  
  // Custom format
  return dateObj.toLocaleDateString(locale, { 
    year: 'numeric', 
    month: '2-digit', 
    day: '2-digit' 
  })
}

/**
 * Format time to string
 */
export const formatTime = (
  date: Date | string | number,
  format: '12h' | '24h' = '12h',
  locale = 'en-US'
): string => {
  const dateObj = new Date(date)
  
  if (isNaN(dateObj.getTime())) {
    return 'Invalid Time'
  }
  
  const options: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: format === '12h'
  }
  
  return dateObj.toLocaleTimeString(locale, options)
}

/**
 * Format date and time
 */
export const formatDateTime = (
  date: Date | string | number,
  format: 'short' | 'medium' | 'long' = 'medium',
  locale = 'en-US'
): string => {
  const dateStr = formatDate(date, format, locale)
  const timeStr = formatTime(date, '12h', locale)
  return `${dateStr} at ${timeStr}`
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
export const getRelativeTime = (
  date: Date | string | number,
  locale = 'en-US'
): string => {
  const dateObj = new Date(date)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000)
  
  if (diffInSeconds < 60) {
    return 'Just now'
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
  }
  
  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`
  }
  
  const diffInWeeks = Math.floor(diffInDays / 7)
  if (diffInWeeks < 4) {
    return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`
  }
  
  const diffInMonths = Math.floor(diffInDays / 30)
  if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`
  }
  
  const diffInYears = Math.floor(diffInDays / 365)
  return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`
}

/**
 * Check if date is today
 */
export const isToday = (date: Date | string | number): boolean => {
  const dateObj = new Date(date)
  const today = new Date()
  
  return dateObj.getDate() === today.getDate() &&
         dateObj.getMonth() === today.getMonth() &&
         dateObj.getFullYear() === today.getFullYear()
}

/**
 * Check if date is yesterday
 */
export const isYesterday = (date: Date | string | number): boolean => {
  const dateObj = new Date(date)
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  
  return dateObj.getDate() === yesterday.getDate() &&
         dateObj.getMonth() === yesterday.getMonth() &&
         dateObj.getFullYear() === yesterday.getFullYear()
}

/**
 * Check if date is this week
 */
export const isThisWeek = (date: Date | string | number): boolean => {
  const dateObj = new Date(date)
  const today = new Date()
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - today.getDay())
  startOfWeek.setHours(0, 0, 0, 0)
  
  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(startOfWeek.getDate() + 6)
  endOfWeek.setHours(23, 59, 59, 999)
  
  return dateObj >= startOfWeek && dateObj <= endOfWeek
}

/**
 * Check if date is this month
 */
export const isThisMonth = (date: Date | string | number): boolean => {
  const dateObj = new Date(date)
  const today = new Date()
  
  return dateObj.getMonth() === today.getMonth() &&
         dateObj.getFullYear() === today.getFullYear()
}

/**
 * Check if date is this year
 */
export const isThisYear = (date: Date | string | number): boolean => {
  const dateObj = new Date(date)
  const today = new Date()
  
  return dateObj.getFullYear() === today.getFullYear()
}

/**
 * Add days to date
 */
export const addDays = (date: Date | string | number, days: number): Date => {
  const dateObj = new Date(date)
  dateObj.setDate(dateObj.getDate() + days)
  return dateObj
}

/**
 * Add months to date
 */
export const addMonths = (date: Date | string | number, months: number): Date => {
  const dateObj = new Date(date)
  dateObj.setMonth(dateObj.getMonth() + months)
  return dateObj
}

/**
 * Add years to date
 */
export const addYears = (date: Date | string | number, years: number): Date => {
  const dateObj = new Date(date)
  dateObj.setFullYear(dateObj.getFullYear() + years)
  return dateObj
}

/**
 * Get start of day
 */
export const startOfDay = (date: Date | string | number): Date => {
  const dateObj = new Date(date)
  dateObj.setHours(0, 0, 0, 0)
  return dateObj
}

/**
 * Get end of day
 */
export const endOfDay = (date: Date | string | number): Date => {
  const dateObj = new Date(date)
  dateObj.setHours(23, 59, 59, 999)
  return dateObj
}

/**
 * Get start of week
 */
export const startOfWeek = (date: Date | string | number): Date => {
  const dateObj = new Date(date)
  const day = dateObj.getDay()
  const diff = dateObj.getDate() - day
  const startOfWeek = new Date(dateObj.setDate(diff))
  startOfWeek.setHours(0, 0, 0, 0)
  return startOfWeek
}

/**
 * Get end of week
 */
export const endOfWeek = (date: Date | string | number): Date => {
  const start = startOfWeek(date)
  const endOfWeek = addDays(start, 6)
  endOfWeek.setHours(23, 59, 59, 999)
  return endOfWeek
}

/**
 * Get difference in days between two dates
 */
export const getDaysDifference = (
  date1: Date | string | number,
  date2: Date | string | number
): number => {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diffTime = Math.abs(d2.getTime() - d1.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

/**
 * Check if date is valid
 */
export const isValidDate = (date: any): boolean => {
  return date instanceof Date && !isNaN(date.getTime())
}

/**
 * Parse date string
 */
export const parseDate = (dateString: string): Date | null => {
  const date = new Date(dateString)
  return isValidDate(date) ? date : null
}

/**
 * Get current timestamp
 */
export const getCurrentTimestamp = (): number => {
  return Date.now()
}

/**
 * Get ISO string
 */
export const getISOString = (date: Date | string | number): string => {
  return new Date(date).toISOString()
}
