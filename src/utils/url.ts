// ===========================================
// URL Utilities
// ===========================================

/**
 * Parse URL parameters
 */
export const parseUrlParams = (url: string): Record<string, string> => {
  const params: Record<string, string> = {}
  const urlObj = new URL(url)
  
  urlObj.searchParams.forEach((value, key) => {
    params[key] = value
  })
  
  return params
}

/**
 * Build URL with parameters
 */
export const buildUrl = (
  baseUrl: string,
  params: Record<string, string | number | boolean> = {}
): string => {
  const url = new URL(baseUrl)
  
  Object.keys(params).forEach(key => {
    url.searchParams.set(key, String(params[key]))
  })
  
  return url.toString()
}

/**
 * Get current URL parameters
 */
export const getCurrentUrlParams = (): Record<string, string> => {
  return parseUrlParams(window.location.href)
}

/**
 * Update URL parameters
 */
export const updateUrlParams = (params: Record<string, string | number | boolean>): void => {
  const url = new URL(window.location.href)
  
  Object.keys(params).forEach(key => {
    if (params[key] === null || params[key] === undefined || params[key] === '') {
      url.searchParams.delete(key)
    } else {
      url.searchParams.set(key, String(params[key]))
    }
  })
  
  window.history.replaceState({}, '', url.toString())
}

/**
 * Remove URL parameters
 */
export const removeUrlParams = (keys: string[]): void => {
  const url = new URL(window.location.href)
  
  keys.forEach(key => {
    url.searchParams.delete(key)
  })
  
  window.history.replaceState({}, '', url.toString())
}

/**
 * Get URL hash
 */
export const getUrlHash = (): string => {
  return window.location.hash.slice(1)
}

/**
 * Set URL hash
 */
export const setUrlHash = (hash: string): void => {
  window.location.hash = hash
}

/**
 * Remove URL hash
 */
export const removeUrlHash = (): void => {
  window.history.replaceState('', document.title, window.location.pathname + window.location.search)
}

/**
 * Check if URL is absolute
 */
export const isAbsoluteUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Check if URL is relative
 */
export const isRelativeUrl = (url: string): boolean => {
  return !isAbsoluteUrl(url)
}

/**
 * Resolve relative URL
 */
export const resolveUrl = (baseUrl: string, relativeUrl: string): string => {
  try {
    return new URL(relativeUrl, baseUrl).toString()
  } catch {
    return relativeUrl
  }
}

/**
 * Get domain from URL
 */
export const getDomain = (url: string): string => {
  try {
    return new URL(url).hostname
  } catch {
    return ''
  }
}

/**
 * Get path from URL
 */
export const getPath = (url: string): string => {
  try {
    return new URL(url).pathname
  } catch {
    return ''
  }
}

/**
 * Get protocol from URL
 */
export const getProtocol = (url: string): string => {
  try {
    return new URL(url).protocol
  } catch {
    return ''
  }
}

/**
 * Check if URL is secure (HTTPS)
 */
export const isSecureUrl = (url: string): boolean => {
  return getProtocol(url) === 'https:'
}

/**
 * Encode URL component
 */
export const encodeUrlComponent = (str: string): string => {
  return encodeURIComponent(str)
}

/**
 * Decode URL component
 */
export const decodeUrlComponent = (str: string): string => {
  return decodeURIComponent(str)
}

/**
 * Encode URL
 */
export const encodeUrl = (str: string): string => {
  return encodeURI(str)
}

/**
 * Decode URL
 */
export const decodeUrl = (str: string): string => {
  return decodeURI(str)
}

/**
 * Create data URL
 */
export const createDataUrl = (data: string, mimeType = 'text/plain'): string => {
  return `data:${mimeType};base64,${btoa(data)}`
}

/**
 * Parse data URL
 */
export const parseDataUrl = (dataUrl: string): { mimeType: string; data: string } | null => {
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/)
  if (!match) return null
  
  return {
    mimeType: match[1],
    data: atob(match[2])
  }
}

/**
 * Download file from URL
 */
export const downloadFromUrl = (url: string, filename?: string): void => {
  const link = document.createElement('a')
  link.href = url
  if (filename) {
    link.download = filename
  }
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Copy URL to clipboard
 */
export const copyUrlToClipboard = async (url: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(url)
    return true
  } catch {
    return false
  }
}

/**
 * Share URL
 */
export const shareUrl = async (url: string, title?: string, text?: string): Promise<boolean> => {
  if (navigator.share) {
    try {
      await navigator.share({
        url,
        title,
        text
      })
      return true
    } catch {
      return false
    }
  }
  
  // Fallback to clipboard
  return copyUrlToClipboard(url)
}

/**
 * Get current URL
 */
export const getCurrentUrl = (): string => {
  return window.location.href
}

/**
 * Navigate to URL
 */
export const navigateToUrl = (url: string, newTab = false): void => {
  if (newTab) {
    window.open(url, '_blank')
  } else {
    window.location.href = url
  }
}

/**
 * Reload current page
 */
export const reloadPage = (): void => {
  window.location.reload()
}

/**
 * Go back in history
 */
export const goBack = (): void => {
  window.history.back()
}

/**
 * Go forward in history
 */
export const goForward = (): void => {
  window.history.forward()
}
