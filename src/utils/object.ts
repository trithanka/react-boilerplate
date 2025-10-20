// ===========================================
// Object Utilities
// ===========================================

/**
 * Deep clone object
 */
export const deepClone = <T>(obj: T): T => {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime()) as unknown as T
  if (obj instanceof Array) return obj.map(item => deepClone(item)) as unknown as T
  if (typeof obj === 'object') {
    const cloned = {} as T
    Object.keys(obj).forEach(key => {
      cloned[key as keyof T] = deepClone(obj[key as keyof T])
    })
    return cloned
  }
  return obj
}

/**
 * Deep merge objects
 */
export const deepMerge = (target: any, ...sources: any[]): any => {
  if (!sources.length) return target
  const source = sources.shift()
  
  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (!target[key]) Object.assign(target, { [key]: {} })
        deepMerge(target[key], source[key])
      } else {
        Object.assign(target, { [key]: source[key] })
      }
    }
  }
  
  return deepMerge(target, ...sources)
}

/**
 * Check if value is object
 */
export const isObject = (item: any): boolean => {
  return item && typeof item === 'object' && !Array.isArray(item)
}

/**
 * Pick specific keys from object
 */
export const pick = <T extends Record<string, any>, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> => {
  const result = {} as Pick<T, K>
  keys.forEach(key => {
    if (key in obj) {
      result[key] = obj[key]
    }
  })
  return result
}

/**
 * Omit specific keys from object
 */
export const omit = <T extends Record<string, any>, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> => {
  const result = { ...obj }
  keys.forEach(key => {
    delete result[key]
  })
  return result
}

/**
 * Get nested property value
 */
export const get = (obj: any, path: string, defaultValue?: any): any => {
  const keys = path.split('.')
  let result = obj
  
  for (const key of keys) {
    if (result === null || result === undefined) {
      return defaultValue
    }
    result = result[key]
  }
  
  return result !== undefined ? result : defaultValue
}

/**
 * Set nested property value
 */
export const set = (obj: any, path: string, value: any): any => {
  const keys = path.split('.')
  const lastKey = keys.pop()!
  let current = obj
  
  for (const key of keys) {
    if (!(key in current) || !isObject(current[key])) {
      current[key] = {}
    }
    current = current[key]
  }
  
  current[lastKey] = value
  return obj
}

/**
 * Check if object has nested property
 */
export const has = (obj: any, path: string): boolean => {
  const keys = path.split('.')
  let current = obj
  
  for (const key of keys) {
    if (!isObject(current) || !(key in current)) {
      return false
    }
    current = current[key]
  }
  
  return true
}

/**
 * Remove nested property
 */
export const unset = (obj: any, path: string): boolean => {
  const keys = path.split('.')
  const lastKey = keys.pop()!
  let current = obj
  
  for (const key of keys) {
    if (!isObject(current) || !(key in current)) {
      return false
    }
    current = current[key]
  }
  
  if (lastKey in current) {
    delete current[lastKey]
    return true
  }
  
  return false
}

/**
 * Get object keys by value
 */
export const keysByValue = <T extends Record<string, any>>(
  obj: T,
  value: any
): (keyof T)[] => {
  return Object.keys(obj).filter(key => obj[key] === value) as (keyof T)[]
}

/**
 * Invert object (swap keys and values)
 */
export const invert = <T extends Record<string, string | number>>(
  obj: T
): Record<string, keyof T> => {
  const result: Record<string, keyof T> = {}
  Object.keys(obj).forEach(key => {
    result[String(obj[key])] = key
  })
  return result
}

/**
 * Map object values
 */
export const mapValues = <T extends Record<string, any>, U>(
  obj: T,
  fn: (value: T[keyof T], key: keyof T) => U
): Record<keyof T, U> => {
  const result = {} as Record<keyof T, U>
  Object.keys(obj).forEach(key => {
    result[key as keyof T] = fn(obj[key as keyof T], key as keyof T)
  })
  return result
}

/**
 * Map object keys
 */
export const mapKeys = <T extends Record<string, any>>(
  obj: T,
  fn: (key: keyof T, value: T[keyof T]) => string
): Record<string, T[keyof T]> => {
  const result: Record<string, T[keyof T]> = {}
  Object.keys(obj).forEach(key => {
    const newKey = fn(key as keyof T, obj[key as keyof T])
    result[newKey] = obj[key as keyof T]
  })
  return result
}

/**
 * Filter object by predicate
 */
export const filterObject = <T extends Record<string, any>>(
  obj: T,
  predicate: (value: T[keyof T], key: keyof T) => boolean
): Partial<T> => {
  const result: Partial<T> = {}
  Object.keys(obj).forEach(key => {
    if (predicate(obj[key as keyof T], key as keyof T)) {
      result[key as keyof T] = obj[key as keyof T]
    }
  })
  return result
}

/**
 * Get object size (number of keys)
 */
export const objectSize = (obj: Record<string, any>): number => {
  return Object.keys(obj).length
}

/**
 * Check if object is empty
 */
export const isEmpty = (obj: Record<string, any>): boolean => {
  return Object.keys(obj).length === 0
}

/**
 * Check if object is not empty
 */
export const isNotEmpty = (obj: Record<string, any>): boolean => {
  return Object.keys(obj).length > 0
}

/**
 * Flatten nested object
 */
export const flattenObject = (
  obj: Record<string, any>,
  prefix = ''
): Record<string, any> => {
  const result: Record<string, any> = {}
  
  Object.keys(obj).forEach(key => {
    const newKey = prefix ? `${prefix}.${key}` : key
    const value = obj[key]
    
    if (isObject(value) && !Array.isArray(value)) {
      Object.assign(result, flattenObject(value, newKey))
    } else {
      result[newKey] = value
    }
  })
  
  return result
}

/**
 * Unflatten object
 */
export const unflattenObject = (obj: Record<string, any>): Record<string, any> => {
  const result: Record<string, any> = {}
  
  Object.keys(obj).forEach(key => {
    const keys = key.split('.')
    let current = result
    
    for (let i = 0; i < keys.length - 1; i++) {
      const k = keys[i]
      if (!(k in current)) {
        current[k] = {}
      }
      current = current[k]
    }
    
    current[keys[keys.length - 1]] = obj[key]
  })
  
  return result
}

/**
 * Compare objects deeply
 */
export const isEqual = (obj1: any, obj2: any): boolean => {
  if (obj1 === obj2) return true
  if (obj1 == null || obj2 == null) return false
  if (typeof obj1 !== typeof obj2) return false
  
  if (typeof obj1 === 'object') {
    const keys1 = Object.keys(obj1)
    const keys2 = Object.keys(obj2)
    
    if (keys1.length !== keys2.length) return false
    
    for (const key of keys1) {
      if (!keys2.includes(key)) return false
      if (!isEqual(obj1[key], obj2[key])) return false
    }
    
    return true
  }
  
  return false
}

/**
 * Create object from array
 */
export const fromPairs = <T>(pairs: [string, T][]): Record<string, T> => {
  const result: Record<string, T> = {}
  pairs.forEach(([key, value]) => {
    result[key] = value
  })
  return result
}

/**
 * Convert object to array of pairs
 */
export const toPairs = <T>(obj: Record<string, T>): [string, T][] => {
  return Object.keys(obj).map(key => [key, obj[key]])
}
