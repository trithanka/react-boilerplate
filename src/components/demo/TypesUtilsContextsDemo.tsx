import React, { useState, useEffect } from 'react'
import { useAuthContext } from '../../contexts/AuthContext'
import { useThemeContext, useThemeStyles } from '../../contexts/ThemeContext'
import { useNotificationContext, useNotificationHelpers } from '../../contexts/NotificationContext'
import { useAppHelpers } from '../../contexts/AppContext'
import {
  formatCurrency,
  formatNumber,
  formatPercentage,
  formatFileSize,
  formatPhoneNumber,
  formatInitials,
  formatSlug,
  formatTruncate,
  formatCapitalize,
  formatTitleCase
} from '../../utils/format'
import {
  isValidEmail,
  isValidPassword,
  isValidPhone,
  isValidUrl,
  validationRules
} from '../../utils/validation'
import {
  localStorage,
  sessionStorage,
  cookies,
  storageWithExpiry
} from '../../utils/storage'
import {
  formatDate,
  formatTime,
  formatDateTime,
  getRelativeTime,
  isToday,
  isYesterday,
  isThisWeek,
  isThisMonth,
  isThisYear,
  addDays,
  addMonths,
  addYears
} from '../../utils/date'
import {
  generateRandomString,
  generateUUID,
  toKebabCase,
  toCamelCase,
  toPascalCase,
  toSnakeCase,
  capitalize,
  capitalizeWords,
  removeExtraSpaces,
  truncate,
  stripHtml,
  escapeHtml,
  isEmpty,
  countWords,
  getInitials,
  maskString,
  maskEmail,
  maskPhone
} from '../../utils/string'
import {
  unique,
  uniqueBy,
  groupBy,
  sortBy,
  shuffle,
  randomItem,
  randomItems,
  chunk,
  flatten,
  intersection,
  union,
  difference,
  sum,
  average,
  min,
  max,
  countOccurrences,
  moveItem,
  removeItem,
  insertItem,
  replaceItem,
  take,
  takeLast,
  skip,
  skipLast,
  partition,
  zip,
  unzip
} from '../../utils/array'
import {
  deepClone,
  deepMerge,
  isObject,
  pick,
  omit,
  get,
  set,
  has,
  unset,
  keysByValue,
  invert,
  mapValues,
  mapKeys,
  filterObject,
  objectSize,
  isEmpty as isObjectEmpty,
  isNotEmpty as isObjectNotEmpty,
  flattenObject,
  unflattenObject,
  isEqual,
  fromPairs,
  toPairs
} from '../../utils/object'
import {
  getElementById,
  querySelector,
  querySelectorAll,
  addClass,
  removeClass,
  toggleClass,
  hasClass,
  setAttribute,
  getAttribute,
  removeAttribute,
  setStyle,
  getStyle,
  getDimensions,
  isVisible,
  isInViewport,
  scrollIntoView,
  getScrollPosition,
  setScrollPosition,
  scrollToTop,
  scrollToBottom,
  createElement,
  removeElement,
  cloneElement,
  getParent,
  getChildren,
  getNextSibling,
  getPreviousSibling,
  closest,
  find,
  findAll
} from '../../utils/dom'
import {
  parseUrlParams,
  buildUrl,
  getCurrentUrlParams,
  updateUrlParams,
  removeUrlParams,
  getUrlHash,
  setUrlHash,
  removeUrlHash,
  isAbsoluteUrl,
  isRelativeUrl,
  resolveUrl,
  getDomain,
  getPath,
  getProtocol,
  isSecureUrl,
  encodeUrlComponent,
  decodeUrlComponent,
  encodeUrl,
  decodeUrl,
  createDataUrl,
  parseDataUrl,
  downloadFromUrl,
  copyUrlToClipboard,
  shareUrl,
  getCurrentUrl,
  navigateToUrl,
  reloadPage,
  goBack,
  goForward
} from '../../utils/url'
import {
  generateRandomString as generateRandomStringCrypto,
  generateRandomBytes,
  hashSHA256,
  hashSHA1,
  hashMD5,
  base64Encode,
  base64Decode,
  base64UrlEncode,
  base64UrlDecode,
  generateUUID as generateUUIDSecure,
  generateShortId,
  generateNumericId,
  generateAlphanumericId,
  xorEncrypt,
  xorDecrypt,
  simpleChecksum,
  generatePassword
} from '../../utils/crypto'
import {
  debounce,
  throttle,
  measureTime,
  createTimer,
  batch,
  memoize,
  retry,
  createLazyLoader,
  createRateLimiter,
  createConnectionPool,
  createCache
} from '../../utils/performance'
import type { ButtonProps, ModalProps, TableColumn, FormField } from '../../types/ui'

const TypesUtilsContextsDemo: React.FC = () => {
  // Contexts
  const auth = useAuthContext()
  const theme = useThemeContext()
  const themeStyles = useThemeStyles()
  const notifications = useNotificationContext()
  const notificationHelpers = useNotificationHelpers()
  const app = useAppHelpers()

  // State
  const [demoData, setDemoData] = useState<any>({})
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    phone: '',
    url: '',
    text: ''
  })
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  // Demo data
  const sampleUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'inactive' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'moderator', status: 'pending' }
  ]

  const sampleNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const sampleObjects = [
    { id: 1, name: 'Item 1', category: 'A', value: 100 },
    { id: 2, name: 'Item 2', category: 'B', value: 200 },
    { id: 3, name: 'Item 3', category: 'A', value: 150 }
  ]

  // Demo functions
  const runFormattingDemo = () => {
    const demo = {
      currency: formatCurrency(1234.56),
      number: formatNumber(1234567),
      percentage: formatPercentage(75.5),
      fileSize: formatFileSize(1024 * 1024 * 5),
      phone: formatPhoneNumber('1234567890'),
      initials: formatInitials('John Doe'),
      slug: formatSlug('Hello World!'),
      truncate: formatTruncate('This is a long text', 10),
      capitalize: formatCapitalize('hello world'),
      titleCase: formatTitleCase('hello world')
    }
    setDemoData(prev => ({ ...prev, formatting: demo }))
    notificationHelpers.showSuccess('Formatting demo completed!')
  }

  const runValidationDemo = () => {
    const emailValid = isValidEmail(formData.email)
    const passwordValid = isValidPassword(formData.password)
    const phoneValid = isValidPhone(formData.phone)
    const urlValid = isValidUrl(formData.url)

    const demo = {
      emailValid,
      passwordValid,
      phoneValid,
      urlValid,
      errors: passwordValid.errors || []
    }
    setDemoData(prev => ({ ...prev, validation: demo }))
    notificationHelpers.showInfo('Validation demo completed!')
  }

  const runStorageDemo = () => {
    // Local storage
    localStorage.set('demo-key', { message: 'Hello from localStorage!' })
    const localValue = localStorage.get('demo-key')

    // Session storage
    sessionStorage.set('demo-session', { message: 'Hello from sessionStorage!' })
    const sessionValue = sessionStorage.get('demo-session')

    // Cookies
    cookies.set('demo-cookie', 'Hello from cookies!', { expires: 7 })
    const cookieValue = cookies.get('demo-cookie')

    // Storage with expiry
    storageWithExpiry.set('demo-expiry', { message: 'This will expire!' }, 5000)
    const expiryValue = storageWithExpiry.get('demo-expiry')

    const demo = {
      localStorage: localValue,
      sessionStorage: sessionValue,
      cookies: cookieValue,
      expiryStorage: expiryValue
    }
    setDemoData(prev => ({ ...prev, storage: demo }))
    notificationHelpers.showSuccess('Storage demo completed!')
  }

  const runDateDemo = () => {
    const now = new Date()
    const demo = {
      formattedDate: formatDate(now),
      formattedTime: formatTime(now),
      formattedDateTime: formatDateTime(now),
      relativeTime: getRelativeTime(now),
      isToday: isToday(now),
      isYesterday: isYesterday(now),
      isThisWeek: isThisWeek(now),
      isThisMonth: isThisMonth(now),
      isThisYear: isThisYear(now),
      addDays: addDays(now, 7),
      addMonths: addMonths(now, 1),
      addYears: addYears(now, 1)
    }
    setDemoData(prev => ({ ...prev, dates: demo }))
    notificationHelpers.showSuccess('Date demo completed!')
  }

  const runStringDemo = () => {
    const demo = {
      randomString: generateRandomString(10),
      uuid: generateUUID(),
      kebabCase: toKebabCase('Hello World'),
      camelCase: toCamelCase('hello world'),
      pascalCase: toPascalCase('hello world'),
      snakeCase: toSnakeCase('Hello World'),
      capitalize: capitalize('hello world'),
      capitalizeWords: capitalizeWords('hello world'),
      removeExtraSpaces: removeExtraSpaces('  hello   world  '),
      truncate: truncate('This is a long text', 10),
      stripHtml: stripHtml('<p>Hello <strong>World</strong></p>'),
      escapeHtml: escapeHtml('<p>Hello World</p>'),
      isEmpty: isEmpty(''),
      countWords: countWords('Hello world this is a test'),
      initials: getInitials('John Doe'),
      maskString: maskString('1234567890', 4),
      maskEmail: maskEmail('john@example.com'),
      maskPhone: maskPhone('1234567890')
    }
    setDemoData(prev => ({ ...prev, strings: demo }))
    notificationHelpers.showSuccess('String demo completed!')
  }

  const runArrayDemo = () => {
    const demo = {
      unique: unique([1, 2, 2, 3, 3, 3]),
      uniqueBy: uniqueBy(sampleUsers, 'role'),
      groupBy: groupBy(sampleUsers, 'role'),
      sortBy: sortBy(sampleUsers, 'name'),
      shuffle: shuffle([1, 2, 3, 4, 5]),
      randomItem: randomItem(sampleUsers),
      randomItems: randomItems(sampleUsers, 2),
      chunk: chunk(sampleNumbers, 3),
      flatten: flatten([[1, 2], [3, 4], [5, 6]]),
      intersection: intersection([1, 2, 3], [2, 3, 4]),
      union: union([1, 2, 3], [2, 3, 4]),
      difference: difference([1, 2, 3], [2, 3, 4]),
      sum: sum(sampleNumbers),
      average: average(sampleNumbers),
      min: min(sampleNumbers),
      max: max(sampleNumbers),
      countOccurrences: countOccurrences([1, 2, 2, 3, 2], 2),
      partition: partition(sampleNumbers, n => n % 2 === 0)
    }
    setDemoData(prev => ({ ...prev, arrays: demo }))
    notificationHelpers.showSuccess('Array demo completed!')
  }

  const runObjectDemo = () => {
    const obj1 = { a: 1, b: { c: 2, d: 3 } }
    const obj2 = { b: { e: 4 }, f: 5 }
    
    const demo = {
      deepClone: deepClone(obj1),
      deepMerge: deepMerge(obj1, obj2),
      isObject: isObject(obj1),
      pick: pick(obj1, ['a', 'b']),
      omit: omit(obj1, ['a']),
      get: get(obj1, 'b.c'),
      set: set({}, 'a.b.c', 42),
      has: has(obj1, 'b.c'),
      keysByValue: keysByValue(obj1, 1),
      invert: invert({ a: '1', b: '2' }),
      mapValues: mapValues(obj1, v => v * 2),
      mapKeys: mapKeys(obj1, k => k.toUpperCase()),
      filterObject: filterObject(obj1, v => v > 1),
      objectSize: objectSize(obj1),
      isEmpty: isObjectEmpty({}),
      isNotEmpty: isObjectNotEmpty(obj1),
      flatten: flattenObject(obj1),
      isEqual: isEqual(obj1, deepClone(obj1)),
      fromPairs: fromPairs([['a', 1], ['b', 2]]),
      toPairs: toPairs(obj1)
    }
    setDemoData(prev => ({ ...prev, objects: demo }))
    notificationHelpers.showSuccess('Object demo completed!')
  }

  const runCryptoDemo = () => {
    const demo = {
      randomString: generateRandomStringCrypto(16),
      uuid: generateUUIDSecure(),
      shortId: generateShortId(8),
      numericId: generateNumericId(8),
      alphanumericId: generateAlphanumericId(8),
      base64Encode: base64Encode('Hello World'),
      base64Decode: base64Decode('SGVsbG8gV29ybGQ='),
      base64UrlEncode: base64UrlEncode('Hello World'),
      base64UrlDecode: base64UrlDecode('SGVsbG8gV29ybGQ'),
      checksum: simpleChecksum('Hello World'),
      password: generatePassword(12, {
        includeUppercase: true,
        includeLowercase: true,
        includeNumbers: true,
        includeSymbols: true
      })
    }
    setDemoData(prev => ({ ...prev, crypto: demo }))
    notificationHelpers.showSuccess('Crypto demo completed!')
  }

  const runPerformanceDemo = async () => {
    const timer = createTimer('Performance Demo')
    
    // Debounced function
    const debouncedFunction = debounce(() => {
      console.log('Debounced function called')
    }, 1000)
    
    // Throttled function
    const throttledFunction = throttle(() => {
      console.log('Throttled function called')
    }, 1000)
    
    // Memoized function
    const memoizedFunction = memoize((n: number) => n * 2)
    
    // Retry function
    const retryFunction = retry(async () => {
      if (Math.random() > 0.5) throw new Error('Random error')
      return 'Success!'
    }, { retries: 3, delay: 100 })
    
    // Cache
    const cache = createCache<string, string>(5000)
    cache.set('key1', 'value1')
    const cachedValue = cache.get('key1')
    
    const demo = {
      debouncedFunction: typeof debouncedFunction,
      throttledFunction: typeof throttledFunction,
      memoizedFunction: memoizedFunction(5),
      retryFunction: await retryFunction,
      cachedValue,
      executionTime: timer.end()
    }
    
    setDemoData(prev => ({ ...prev, performance: demo }))
    notificationHelpers.showSuccess('Performance demo completed!')
  }

  const runAllDemos = async () => {
    setIsLoading(true)
    try {
      runFormattingDemo()
      runValidationDemo()
      runStorageDemo()
      runDateDemo()
      runStringDemo()
      runArrayDemo()
      runObjectDemo()
      runCryptoDemo()
      await runPerformanceDemo()
      notificationHelpers.showSuccess('All demos completed successfully!')
    } catch (error) {
      notificationHelpers.handleApiError(error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate form
    const rules = {
      email: [validationRules.required(), validationRules.email()],
      password: [validationRules.required(), validationRules.minLength(8)],
      phone: [validationRules.required()],
      url: [validationRules.required()],
      text: [validationRules.required()]
    }
    
    const errors = Object.keys(rules).reduce((acc, key) => {
      const fieldRules = rules[key as keyof typeof rules]
      for (const rule of fieldRules) {
        const error = rule(formData[key as keyof typeof formData])
        if (error) {
          acc[key] = error
          break
        }
      }
      return acc
    }, {} as Record<string, string>)
    
    setValidationErrors(errors)
    
    if (Object.keys(errors).length === 0) {
      notificationHelpers.showSuccess('Form submitted successfully!')
    } else {
      notificationHelpers.handleValidationError(errors)
    }
  }

  return (
    <div className={`min-h-screen ${themeStyles.background} ${themeStyles.text}`}>
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className={`${themeStyles.card} rounded-lg shadow-md p-6 mb-8`}>
          <h1 className="text-3xl font-bold mb-4">
            🛠️ Types, Utils & Contexts Demo
          </h1>
          <p className={`${themeStyles.textSecondary} mb-6`}>
            Comprehensive demonstration of all utility functions, types, and React contexts
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button
              onClick={runAllDemos}
              disabled={isLoading}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                isLoading ? 'bg-gray-400 cursor-not-allowed' : themeStyles.button.primary
              }`}
            >
              {isLoading ? 'Running Demos...' : 'Run All Demos'}
            </button>
            
            <button
              onClick={() => setDemoData({})}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${themeStyles.button.secondary}`}
            >
              Clear Results
            </button>
          </div>
        </div>

        {/* Contexts Demo */}
        <div className={`${themeStyles.card} rounded-lg shadow-md p-6 mb-8`}>
          <h2 className="text-2xl font-bold mb-4">🎯 React Contexts</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Auth Context */}
            <div className={`${themeStyles.card} p-4 rounded-lg border ${themeStyles.border}`}>
              <h3 className="font-semibold mb-2">Auth Context</h3>
              <p className="text-sm mb-2">Authenticated: {auth.isAuthenticated ? 'Yes' : 'No'}</p>
              <p className="text-sm mb-2">User: {auth.userName}</p>
              <p className="text-sm">Role: {auth.isAdmin ? 'Admin' : 'User'}</p>
            </div>

            {/* Theme Context */}
            <div className={`${themeStyles.card} p-4 rounded-lg border ${themeStyles.border}`}>
              <h3 className="font-semibold mb-2">Theme Context</h3>
              <p className="text-sm mb-2">Theme: {theme.theme}</p>
              <p className="text-sm mb-2">Color: {theme.primaryColor}</p>
              <p className="text-sm">Dark Mode: {theme.isDark ? 'Yes' : 'No'}</p>
            </div>

            {/* Notification Context */}
            <div className={`${themeStyles.card} p-4 rounded-lg border ${themeStyles.border}`}>
              <h3 className="font-semibold mb-2">Notification Context</h3>
              <p className="text-sm mb-2">Active: {notifications.notifications.length}</p>
              <button
                onClick={() => notificationHelpers.showSuccess('Test Success', 'This is a test notification')}
                className="text-xs px-2 py-1 bg-green-500 text-white rounded"
              >
                Test Success
              </button>
            </div>

            {/* App Context */}
            <div className={`${themeStyles.card} p-4 rounded-lg border ${themeStyles.border}`}>
              <h3 className="font-semibold mb-2">App Context</h3>
              <p className="text-sm mb-2">Loading: {app.isLoading ? 'Yes' : 'No'}</p>
              <p className="text-sm mb-2">Page: {app.currentPage}</p>
              <p className="text-sm">Sidebar: {app.sidebarOpen ? 'Open' : 'Closed'}</p>
            </div>
          </div>
        </div>

        {/* Form Demo */}
        <div className={`${themeStyles.card} rounded-lg shadow-md p-6 mb-8`}>
          <h2 className="text-2xl font-bold mb-4">📝 Form Validation Demo</h2>
          
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className={`w-full px-3 py-2 rounded border ${themeStyles.input} ${
                    validationErrors.email ? 'border-red-500' : ''
                  }`}
                  placeholder="Enter email"
                />
                {validationErrors.email && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className={`w-full px-3 py-2 rounded border ${themeStyles.input} ${
                    validationErrors.password ? 'border-red-500' : ''
                  }`}
                  placeholder="Enter password"
                />
                {validationErrors.password && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.password}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className={`w-full px-3 py-2 rounded border ${themeStyles.input} ${
                    validationErrors.phone ? 'border-red-500' : ''
                  }`}
                  placeholder="Enter phone"
                />
                {validationErrors.phone && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                  className={`w-full px-3 py-2 rounded border ${themeStyles.input} ${
                    validationErrors.url ? 'border-red-500' : ''
                  }`}
                  placeholder="Enter URL"
                />
                {validationErrors.url && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.url}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${themeStyles.button.primary}`}
            >
              Submit Form
            </button>
          </form>
        </div>

        {/* Demo Results */}
        {Object.keys(demoData).length > 0 && (
          <div className={`${themeStyles.card} rounded-lg shadow-md p-6`}>
            <h2 className="text-2xl font-bold mb-4">📊 Demo Results</h2>
            
            <div className="space-y-6">
              {Object.entries(demoData).map(([category, data]) => (
                <div key={category} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                  <h3 className="text-lg font-semibold mb-3 capitalize">{category}</h3>
                  <pre className={`${themeStyles.background} p-4 rounded border ${themeStyles.border} overflow-x-auto text-sm`}>
                    {JSON.stringify(data, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TypesUtilsContextsDemo
