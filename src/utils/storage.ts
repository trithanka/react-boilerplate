// ===========================================
// Storage Utilities
// ===========================================

/**
 * Local Storage utilities
 */
export const localStorage = {
  /**
   * Get item from localStorage
   */
  get: <T = any>(key: string, defaultValue?: T): T | null => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue || null
    } catch {
      return defaultValue || null
    }
  },

  /**
   * Set item in localStorage
   */
  set: <T = any>(key: string, value: T): void => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  },

  /**
   * Remove item from localStorage
   */
  remove: (key: string): void => {
    try {
      window.localStorage.removeItem(key)
    } catch (error) {
      console.error('Failed to remove from localStorage:', error)
    }
  },

  /**
   * Clear all localStorage
   */
  clear: (): void => {
    try {
      window.localStorage.clear()
    } catch (error) {
      console.error('Failed to clear localStorage:', error)
    }
  },

  /**
   * Check if key exists in localStorage
   */
  has: (key: string): boolean => {
    return window.localStorage.getItem(key) !== null
  },

  /**
   * Get all keys from localStorage
   */
  keys: (): string[] => {
    return Object.keys(window.localStorage)
  }
}

/**
 * Session Storage utilities
 */
export const sessionStorage = {
  /**
   * Get item from sessionStorage
   */
  get: <T = any>(key: string, defaultValue?: T): T | null => {
    try {
      const item = window.sessionStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue || null
    } catch {
      return defaultValue || null
    }
  },

  /**
   * Set item in sessionStorage
   */
  set: <T = any>(key: string, value: T): void => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Failed to save to sessionStorage:', error)
    }
  },

  /**
   * Remove item from sessionStorage
   */
  remove: (key: string): void => {
    try {
      window.sessionStorage.removeItem(key)
    } catch (error) {
      console.error('Failed to remove from sessionStorage:', error)
    }
  },

  /**
   * Clear all sessionStorage
   */
  clear: (): void => {
    try {
      window.sessionStorage.clear()
    } catch (error) {
      console.error('Failed to clear sessionStorage:', error)
    }
  },

  /**
   * Check if key exists in sessionStorage
   */
  has: (key: string): boolean => {
    return window.sessionStorage.getItem(key) !== null
  }
}

/**
 * Cookie utilities
 */
export const cookies = {
  /**
   * Get cookie value
   */
  get: (name: string): string | null => {
    const value = `; ${document.cookie}`
    const parts = value.split(`; ${name}=`)
    if (parts.length === 2) {
      return parts.pop()?.split(';').shift() || null
    }
    return null
  },

  /**
   * Set cookie
   */
  set: (
    name: string,
    value: string,
    options: {
      expires?: Date | number
      path?: string
      domain?: string
      secure?: boolean
      sameSite?: 'strict' | 'lax' | 'none'
    } = {}
  ): void => {
    let cookieString = `${name}=${value}`

    if (options.expires) {
      const expires = options.expires instanceof Date 
        ? options.expires 
        : new Date(Date.now() + options.expires * 864e5)
      cookieString += `; expires=${expires.toUTCString()}`
    }

    if (options.path) {
      cookieString += `; path=${options.path}`
    }

    if (options.domain) {
      cookieString += `; domain=${options.domain}`
    }

    if (options.secure) {
      cookieString += '; secure'
    }

    if (options.sameSite) {
      cookieString += `; samesite=${options.sameSite}`
    }

    document.cookie = cookieString
  },

  /**
   * Remove cookie
   */
  remove: (name: string, path = '/', domain?: string): void => {
    cookies.set(name, '', {
      expires: new Date(0),
      path,
      domain
    })
  },

  /**
   * Check if cookie exists
   */
  has: (name: string): boolean => {
    return cookies.get(name) !== null
  }
}

/**
 * IndexedDB utilities (simplified)
 */
export const indexedDB = {
  /**
   * Open database
   */
  open: (name: string, version: number): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
      const request = window.indexedDB.open(name, version)
      
      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
      
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result
        // Add object stores here
      }
    })
  },

  /**
   * Get data from IndexedDB
   */
  get: async <T = any>(
    dbName: string,
    storeName: string,
    key: string
  ): Promise<T | null> => {
    try {
      const db = await indexedDB.open(dbName, 1)
      const transaction = db.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.get(key)
      
      return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
      })
    } catch {
      return null
    }
  },

  /**
   * Set data in IndexedDB
   */
  set: async <T = any>(
    dbName: string,
    storeName: string,
    key: string,
    value: T
  ): Promise<void> => {
    try {
      const db = await indexedDB.open(dbName, 1)
      const transaction = db.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      store.put(value, key)
    } catch (error) {
      console.error('Failed to save to IndexedDB:', error)
    }
  }
}

/**
 * Storage with expiration
 */
export const storageWithExpiry = {
  /**
   * Set item with expiration
   */
  set: <T = any>(key: string, value: T, ttl: number): void => {
    const item = {
      value,
      expiry: Date.now() + ttl
    }
    localStorage.set(key, item)
  },

  /**
   * Get item with expiration check
   */
  get: <T = any>(key: string): T | null => {
    const item = localStorage.get<{ value: T; expiry: number }>(key)
    
    if (!item) return null
    
    if (Date.now() > item.expiry) {
      localStorage.remove(key)
      return null
    }
    
    return item.value
  }
}
