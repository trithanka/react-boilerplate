// ===========================================
// Array Utilities
// ===========================================

/**
 * Remove duplicates from array
 */
export const unique = <T>(array: T[]): T[] => {
  return [...new Set(array)]
}

/**
 * Remove duplicates by key
 */
export const uniqueBy = <T>(array: T[], key: keyof T): T[] => {
  const seen = new Set()
  return array.filter(item => {
    const value = item[key]
    if (seen.has(value)) {
      return false
    }
    seen.add(value)
    return true
  })
}

/**
 * Group array by key
 */
export const groupBy = <T>(array: T[], key: keyof T): Record<string, T[]> => {
  return array.reduce((groups, item) => {
    const group = String(item[key])
    groups[group] = groups[group] || []
    groups[group].push(item)
    return groups
  }, {} as Record<string, T[]>)
}

/**
 * Sort array by key
 */
export const sortBy = <T>(array: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] => {
  return [...array].sort((a, b) => {
    const aVal = a[key]
    const bVal = b[key]
    
    if (aVal < bVal) return direction === 'asc' ? -1 : 1
    if (aVal > bVal) return direction === 'asc' ? 1 : -1
    return 0
  })
}

/**
 * Shuffle array
 */
export const shuffle = <T>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Get random item from array
 */
export const randomItem = <T>(array: T[]): T | undefined => {
  return array[Math.floor(Math.random() * array.length)]
}

/**
 * Get random items from array
 */
export const randomItems = <T>(array: T[], count: number): T[] => {
  const shuffled = shuffle(array)
  return shuffled.slice(0, count)
}

/**
 * Chunk array into smaller arrays
 */
export const chunk = <T>(array: T[], size: number): T[][] => {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

/**
 * Flatten nested arrays
 */
export const flatten = <T>(array: (T | T[])[]): T[] => {
  return array.reduce((flat, item) => {
    return flat.concat(Array.isArray(item) ? flatten(item) : item)
  }, [] as T[])
}

/**
 * Get intersection of two arrays
 */
export const intersection = <T>(array1: T[], array2: T[]): T[] => {
  return array1.filter(item => array2.includes(item))
}

/**
 * Get union of two arrays
 */
export const union = <T>(array1: T[], array2: T[]): T[] => {
  return unique([...array1, ...array2])
}

/**
 * Get difference of two arrays
 */
export const difference = <T>(array1: T[], array2: T[]): T[] => {
  return array1.filter(item => !array2.includes(item))
}

/**
 * Get symmetric difference of two arrays
 */
export const symmetricDifference = <T>(array1: T[], array2: T[]): T[] => {
  return difference(union(array1, array2), intersection(array1, array2))
}

/**
 * Sum array of numbers
 */
export const sum = (array: number[]): number => {
  return array.reduce((total, num) => total + num, 0)
}

/**
 * Average of array of numbers
 */
export const average = (array: number[]): number => {
  return array.length === 0 ? 0 : sum(array) / array.length
}

/**
 * Min value in array
 */
export const min = (array: number[]): number => {
  return Math.min(...array)
}

/**
 * Max value in array
 */
export const max = (array: number[]): number => {
  return Math.max(...array)
}

/**
 * Count occurrences of value
 */
export const countOccurrences = <T>(array: T[], value: T): number => {
  return array.filter(item => item === value).length
}

/**
 * Find index of last occurrence
 */
export const lastIndexOf = <T>(array: T[], value: T): number => {
  for (let i = array.length - 1; i >= 0; i--) {
    if (array[i] === value) return i
  }
  return -1
}

/**
 * Move item in array
 */
export const moveItem = <T>(array: T[], fromIndex: number, toIndex: number): T[] => {
  const newArray = [...array]
  const item = newArray.splice(fromIndex, 1)[0]
  newArray.splice(toIndex, 0, item)
  return newArray
}

/**
 * Remove item by value
 */
export const removeItem = <T>(array: T[], value: T): T[] => {
  return array.filter(item => item !== value)
}

/**
 * Remove item by index
 */
export const removeItemByIndex = <T>(array: T[], index: number): T[] => {
  return array.filter((_, i) => i !== index)
}

/**
 * Insert item at index
 */
export const insertItem = <T>(array: T[], item: T, index: number): T[] => {
  const newArray = [...array]
  newArray.splice(index, 0, item)
  return newArray
}

/**
 * Replace item at index
 */
export const replaceItem = <T>(array: T[], item: T, index: number): T[] => {
  const newArray = [...array]
  newArray[index] = item
  return newArray
}

/**
 * Get first n items
 */
export const take = <T>(array: T[], n: number): T[] => {
  return array.slice(0, n)
}

/**
 * Get last n items
 */
export const takeLast = <T>(array: T[], n: number): T[] => {
  return array.slice(-n)
}

/**
 * Skip first n items
 */
export const skip = <T>(array: T[], n: number): T[] => {
  return array.slice(n)
}

/**
 * Skip last n items
 */
export const skipLast = <T>(array: T[], n: number): T[] => {
  return array.slice(0, -n)
}

/**
 * Partition array based on condition
 */
export const partition = <T>(array: T[], predicate: (item: T) => boolean): [T[], T[]] => {
  const truthy: T[] = []
  const falsy: T[] = []
  
  array.forEach(item => {
    if (predicate(item)) {
      truthy.push(item)
    } else {
      falsy.push(item)
    }
  })
  
  return [truthy, falsy]
}

/**
 * Zip two arrays together
 */
export const zip = <T, U>(array1: T[], array2: U[]): [T, U][] => {
  const length = Math.min(array1.length, array2.length)
  const result: [T, U][] = []
  
  for (let i = 0; i < length; i++) {
    result.push([array1[i], array2[i]])
  }
  
  return result
}

/**
 * Unzip array of tuples
 */
export const unzip = <T, U>(array: [T, U][]): [T[], U[]] => {
  const first: T[] = []
  const second: U[] = []
  
  array.forEach(([a, b]) => {
    first.push(a)
    second.push(b)
  })
  
  return [first, second]
}
