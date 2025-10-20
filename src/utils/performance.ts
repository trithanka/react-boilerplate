// ===========================================
// Performance Utilities
// ===========================================

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate = false
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      if (!immediate) func(...args)
    }
    
    const callNow = immediate && !timeout
    
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(later, wait)
    
    if (callNow) func(...args)
  }
}

/**
 * Throttle function
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * Measure function execution time
 */
export const measureTime = async <T>(
  fn: () => T | Promise<T>,
  label?: string
): Promise<{ result: T; time: number }> => {
  const start = performance.now()
  const result = await fn()
  const end = performance.now()
  const time = end - start
  
  if (label) {
    console.log(`${label}: ${time.toFixed(2)}ms`)
  }
  
  return { result, time }
}

/**
 * Create performance timer
 */
export const createTimer = (label?: string) => {
  const start = performance.now()
  
  return {
    end: () => {
      const end = performance.now()
      const time = end - start
      
      if (label) {
        console.log(`${label}: ${time.toFixed(2)}ms`)
      }
      
      return time
    }
  }
}

/**
 * Batch function calls
 */
export const batch = <T extends (...args: any[]) => any>(
  fn: T,
  delay = 0
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null
  let args: Parameters<T>[] = []
  
  return function executedFunction(...newArgs: Parameters<T>) {
    args.push(newArgs)
    
    if (timeout) clearTimeout(timeout)
    
    timeout = setTimeout(() => {
      fn(args)
      args = []
    }, delay)
  }
}

/**
 * Memoize function
 */
export const memoize = <T extends (...args: any[]) => any>(
  fn: T,
  keyGenerator?: (...args: Parameters<T>) => string
): T => {
  const cache = new Map<string, ReturnType<T>>()
  
  return ((...args: Parameters<T>) => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args)
    
    if (cache.has(key)) {
      return cache.get(key)
    }
    
    const result = fn(...args)
    cache.set(key, result)
    return result
  }) as T
}

/**
 * Retry function with exponential backoff
 */
export const retry = async <T>(
  fn: () => Promise<T>,
  options: {
    retries?: number
    delay?: number
    backoff?: number
    maxDelay?: number
  } = {}
): Promise<T> => {
  const {
    retries = 3,
    delay = 1000,
    backoff = 2,
    maxDelay = 10000
  } = options
  
  let lastError: Error
  
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error
      
      if (i === retries) {
        throw lastError
      }
      
      const currentDelay = Math.min(delay * Math.pow(backoff, i), maxDelay)
      await new Promise(resolve => setTimeout(resolve, currentDelay))
    }
  }
  
  throw lastError!
}

/**
 * Create lazy loader
 */
export const createLazyLoader = <T>(
  loader: () => Promise<T>,
  options: {
    cache?: boolean
    ttl?: number
  } = {}
) => {
  const { cache = true, ttl = 300000 } = options // 5 minutes default TTL
  let cached: T | null = null
  let loading: Promise<T> | null = null
  let lastLoad = 0
  
  return async (): Promise<T> => {
    if (cache && cached && (Date.now() - lastLoad) < ttl) {
      return cached
    }
    
    if (loading) {
      return loading
    }
    
    loading = loader().then(result => {
      cached = result
      lastLoad = Date.now()
      loading = null
      return result
    })
    
    return loading
  }
}

/**
 * Create rate limiter
 */
export const createRateLimiter = (
  maxRequests: number,
  windowMs: number
) => {
  const requests: number[] = []
  
  return (): boolean => {
    const now = Date.now()
    const windowStart = now - windowMs
    
    // Remove old requests
    while (requests.length > 0 && requests[0] < windowStart) {
      requests.shift()
    }
    
    if (requests.length >= maxRequests) {
      return false
    }
    
    requests.push(now)
    return true
  }
}

/**
 * Create connection pool
 */
export const createConnectionPool = <T>(
  factory: () => Promise<T>,
  maxConnections = 10
) => {
  const pool: T[] = []
  const waiting: Array<{ resolve: (conn: T) => void; reject: (err: Error) => void }> = []
  
  const createConnection = async (): Promise<T> => {
    try {
      return await factory()
    } catch (error) {
      throw new Error(`Failed to create connection: ${error}`)
    }
  }
  
  const getConnection = (): Promise<T> => {
    return new Promise((resolve, reject) => {
      if (pool.length > 0) {
        const conn = pool.pop()!
        resolve(conn)
      } else if (pool.length + waiting.length < maxConnections) {
        createConnection().then(resolve).catch(reject)
      } else {
        waiting.push({ resolve, reject })
      }
    })
  }
  
  const releaseConnection = (conn: T): void => {
    if (waiting.length > 0) {
      const { resolve } = waiting.shift()!
      resolve(conn)
    } else {
      pool.push(conn)
    }
  }
  
  return { getConnection, releaseConnection }
}

/**
 * Create cache with TTL
 */
export const createCache = <K, V>(ttl = 300000) => {
  const cache = new Map<K, { value: V; expires: number }>()
  
  const get = (key: K): V | undefined => {
    const item = cache.get(key)
    if (!item) return undefined
    
    if (Date.now() > item.expires) {
      cache.delete(key)
      return undefined
    }
    
    return item.value
  }
  
  const set = (key: K, value: V): void => {
    cache.set(key, {
      value,
      expires: Date.now() + ttl
    })
  }
  
  const has = (key: K): boolean => {
    const item = cache.get(key)
    if (!item) return false
    
    if (Date.now() > item.expires) {
      cache.delete(key)
      return false
    }
    
    return true
  }
  
  const delete_ = (key: K): boolean => {
    return cache.delete(key)
  }
  
  const clear = (): void => {
    cache.clear()
  }
  
  const size = (): number => {
    return cache.size
  }
  
  return { get, set, has, delete: delete_, clear, size }
}
