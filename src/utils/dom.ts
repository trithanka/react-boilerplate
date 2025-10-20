// ===========================================
// DOM Utilities
// ===========================================

/**
 * Get element by ID
 */
export const getElementById = (id: string): HTMLElement | null => {
  return document.getElementById(id)
}

/**
 * Get elements by class name
 */
export const getElementsByClassName = (className: string): HTMLCollectionOf<Element> => {
  return document.getElementsByClassName(className)
}

/**
 * Query selector
 */
export const querySelector = <T extends Element = Element>(selector: string): T | null => {
  return document.querySelector<T>(selector)
}

/**
 * Query selector all
 */
export const querySelectorAll = <T extends Element = Element>(selector: string): NodeListOf<T> => {
  return document.querySelectorAll<T>(selector)
}

/**
 * Add event listener
 */
export const addEventListener = <K extends keyof HTMLElementEventMap>(
  element: HTMLElement,
  event: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  options?: boolean | AddEventListenerOptions
): void => {
  element.addEventListener(event, handler, options)
}

/**
 * Remove event listener
 */
export const removeEventListener = <K extends keyof HTMLElementEventMap>(
  element: HTMLElement,
  event: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  options?: boolean | EventListenerOptions
): void => {
  element.removeEventListener(event, handler, options)
}

/**
 * Add class to element
 */
export const addClass = (element: HTMLElement, className: string): void => {
  element.classList.add(className)
}

/**
 * Remove class from element
 */
export const removeClass = (element: HTMLElement, className: string): void => {
  element.classList.remove(className)
}

/**
 * Toggle class on element
 */
export const toggleClass = (element: HTMLElement, className: string): void => {
  element.classList.toggle(className)
}

/**
 * Check if element has class
 */
export const hasClass = (element: HTMLElement, className: string): boolean => {
  return element.classList.contains(className)
}

/**
 * Set element attribute
 */
export const setAttribute = (element: HTMLElement, name: string, value: string): void => {
  element.setAttribute(name, value)
}

/**
 * Get element attribute
 */
export const getAttribute = (element: HTMLElement, name: string): string | null => {
  return element.getAttribute(name)
}

/**
 * Remove element attribute
 */
export const removeAttribute = (element: HTMLElement, name: string): void => {
  element.removeAttribute(name)
}

/**
 * Set element style
 */
export const setStyle = (element: HTMLElement, property: string, value: string): void => {
  element.style.setProperty(property, value)
}

/**
 * Get element style
 */
export const getStyle = (element: HTMLElement, property: string): string => {
  return getComputedStyle(element).getPropertyValue(property)
}

/**
 * Get element dimensions
 */
export const getDimensions = (element: HTMLElement): {
  width: number
  height: number
  top: number
  left: number
  right: number
  bottom: number
} => {
  const rect = element.getBoundingClientRect()
  return {
    width: rect.width,
    height: rect.height,
    top: rect.top,
    left: rect.left,
    right: rect.right,
    bottom: rect.bottom
  }
}

/**
 * Check if element is visible
 */
export const isVisible = (element: HTMLElement): boolean => {
  const style = getComputedStyle(element)
  return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0'
}

/**
 * Check if element is in viewport
 */
export const isInViewport = (element: HTMLElement): boolean => {
  const rect = element.getBoundingClientRect()
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}

/**
 * Scroll element into view
 */
export const scrollIntoView = (
  element: HTMLElement,
  options: ScrollIntoViewOptions = { behavior: 'smooth', block: 'center' }
): void => {
  element.scrollIntoView(options)
}

/**
 * Get scroll position
 */
export const getScrollPosition = (): { x: number; y: number } => {
  return {
    x: window.pageXOffset || document.documentElement.scrollLeft,
    y: window.pageYOffset || document.documentElement.scrollTop
  }
}

/**
 * Set scroll position
 */
export const setScrollPosition = (x: number, y: number): void => {
  window.scrollTo(x, y)
}

/**
 * Smooth scroll to position
 */
export const smoothScrollTo = (x: number, y: number): void => {
  window.scrollTo({ left: x, top: y, behavior: 'smooth' })
}

/**
 * Smooth scroll to top
 */
export const scrollToTop = (): void => {
  smoothScrollTo(0, 0)
}

/**
 * Smooth scroll to bottom
 */
export const scrollToBottom = (): void => {
  smoothScrollTo(0, document.documentElement.scrollHeight)
}

/**
 * Create element
 */
export const createElement = <K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  attributes?: Record<string, string>,
  textContent?: string
): HTMLElementTagNameMap[K] => {
  const element = document.createElement(tagName)
  
  if (attributes) {
    Object.keys(attributes).forEach(key => {
      setAttribute(element, key, attributes[key])
    })
  }
  
  if (textContent) {
    element.textContent = textContent
  }
  
  return element
}

/**
 * Remove element
 */
export const removeElement = (element: HTMLElement): void => {
  element.remove()
}

/**
 * Clone element
 */
export const cloneElement = (element: HTMLElement, deep = true): HTMLElement => {
  return element.cloneNode(deep) as HTMLElement
}

/**
 * Get parent element
 */
export const getParent = (element: HTMLElement): HTMLElement | null => {
  return element.parentElement
}

/**
 * Get child elements
 */
export const getChildren = (element: HTMLElement): HTMLCollectionOf<Element> => {
  return element.children
}

/**
 * Get next sibling element
 */
export const getNextSibling = (element: HTMLElement): Element | null => {
  return element.nextElementSibling
}

/**
 * Get previous sibling element
 */
export const getPreviousSibling = (element: HTMLElement): Element | null => {
  return element.previousElementSibling
}

/**
 * Find closest parent element
 */
export const closest = (element: HTMLElement, selector: string): HTMLElement | null => {
  return element.closest(selector)
}

/**
 * Find elements within element
 */
export const find = <T extends Element = Element>(
  element: HTMLElement,
  selector: string
): T | null => {
  return element.querySelector<T>(selector)
}

/**
 * Find all elements within element
 */
export const findAll = <T extends Element = Element>(
  element: HTMLElement,
  selector: string
): NodeListOf<T> => {
  return element.querySelectorAll<T>(selector)
}
