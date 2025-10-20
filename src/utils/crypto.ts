// ===========================================
// Crypto Utilities
// ===========================================

/**
 * Generate random string
 */
export const generateRandomString = (length = 32): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Generate random bytes
 */
export const generateRandomBytes = (length = 16): Uint8Array => {
  return crypto.getRandomValues(new Uint8Array(length))
}

/**
 * Hash string using SHA-256
 */
export const hashSHA256 = async (text: string): Promise<string> => {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Hash string using SHA-1
 */
export const hashSHA1 = async (text: string): Promise<string> => {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hashBuffer = await crypto.subtle.digest('SHA-1', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Hash string using MD5 (not cryptographically secure)
 */
export const hashMD5 = (text: string): string => {
  // Simple MD5 implementation (not cryptographically secure)
  function md5cycle(x: number[], k: number[]) {
    let a = x[0], b = x[1], c = x[2], d = x[3]
    
    a = ff(a, b, c, d, k[0], 7, -680876936)
    d = ff(d, a, b, c, k[1], 12, -389564586)
    c = ff(c, d, a, b, k[2], 17, 606105819)
    b = ff(b, c, d, a, k[3], 22, -1044525330)
    a = ff(a, b, c, d, k[4], 7, -176418897)
    d = ff(d, a, b, c, k[5], 12, 1200080426)
    c = ff(c, d, a, b, k[6], 17, -1473231341)
    b = ff(b, c, d, a, k[7], 22, -45705983)
    a = ff(a, b, c, d, k[8], 7, 1770035416)
    d = ff(d, a, b, c, k[9], 12, -1958414417)
    c = ff(c, d, a, b, k[10], 17, -42063)
    b = ff(b, c, d, a, k[11], 22, -1990404162)
    a = ff(a, b, c, d, k[12], 7, 1804603682)
    d = ff(d, a, b, c, k[13], 12, -40341101)
    c = ff(c, d, a, b, k[14], 17, -1502002290)
    b = ff(b, c, d, a, k[15], 22, 1236535329)
    
    x[0] = add32(a, x[0])
    x[1] = add32(b, x[1])
    x[2] = add32(c, x[2])
    x[3] = add32(d, x[3])
  }
  
  function ff(a: number, b: number, c: number, d: number, x: number, s: number, t: number) {
    a = add32(a, add32(add32(b & c, ~b & d), add32(x, t)))
    return add32(rol(a, s), b)
  }
  
  function add32(a: number, b: number) {
    return (a + b) & 0xFFFFFFFF
  }
  
  function rol(num: number, cnt: number) {
    return (num << cnt) | (num >>> (32 - cnt))
  }
  
  const msg = text
  const msgLength = msg.length
  const msgBytes = new Array(msgLength)
  
  for (let i = 0; i < msgLength; i++) {
    msgBytes[i] = msg.charCodeAt(i)
  }
  
  const msgLengthBits = msgLength * 8
  const msgLengthBytes = new Array(8)
  
  for (let i = 0; i < 8; i++) {
    msgLengthBytes[i] = (msgLengthBits >>> (i * 8)) & 0xFF
  }
  
  const msgPadded = msgBytes.concat([0x80])
  while (msgPadded.length % 64 !== 56) {
    msgPadded.push(0)
  }
  msgPadded.push(...msgLengthBytes)
  
  const x = new Array(16)
  const h = [0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476]
  
  for (let i = 0; i < msgPadded.length; i += 64) {
    for (let j = 0; j < 16; j++) {
      x[j] = (msgPadded[i + j * 4 + 3] << 24) |
             (msgPadded[i + j * 4 + 2] << 16) |
             (msgPadded[i + j * 4 + 1] << 8) |
             msgPadded[i + j * 4]
    }
    md5cycle(h, x)
  }
  
  return h.map(h => h.toString(16).padStart(8, '0')).join('')
}

/**
 * Base64 encode
 */
export const base64Encode = (str: string): string => {
  return btoa(str)
}

/**
 * Base64 decode
 */
export const base64Decode = (str: string): string => {
  return atob(str)
}

/**
 * Base64 URL encode
 */
export const base64UrlEncode = (str: string): string => {
  return btoa(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
}

/**
 * Base64 URL decode
 */
export const base64UrlDecode = (str: string): string => {
  str = str.replace(/-/g, '+').replace(/_/g, '/')
  while (str.length % 4) {
    str += '='
  }
  return atob(str)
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
 * Generate short ID
 */
export const generateShortId = (length = 8): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Generate numeric ID
 */
export const generateNumericId = (length = 8): string => {
  const chars = '0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Generate alphanumeric ID
 */
export const generateAlphanumericId = (length = 8): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * XOR encryption (not secure, for simple obfuscation)
 */
export const xorEncrypt = (text: string, key: string): string => {
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(
      text.charCodeAt(i) ^ key.charCodeAt(i % key.length)
    )
  }
  return base64Encode(result)
}

/**
 * XOR decryption (not secure, for simple obfuscation)
 */
export const xorDecrypt = (encrypted: string, key: string): string => {
  const text = base64Decode(encrypted)
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(
      text.charCodeAt(i) ^ key.charCodeAt(i % key.length)
    )
  }
  return result
}

/**
 * Simple checksum
 */
export const simpleChecksum = (text: string): number => {
  let checksum = 0
  for (let i = 0; i < text.length; i++) {
    checksum += text.charCodeAt(i)
  }
  return checksum & 0xFFFFFFFF
}

/**
 * Generate password
 */
export const generatePassword = (
  length = 12,
  options: {
    includeUppercase?: boolean
    includeLowercase?: boolean
    includeNumbers?: boolean
    includeSymbols?: boolean
  } = {}
): string => {
  const {
    includeUppercase = true,
    includeLowercase = true,
    includeNumbers = true,
    includeSymbols = true
  } = options
  
  let chars = ''
  if (includeUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  if (includeLowercase) chars += 'abcdefghijklmnopqrstuvwxyz'
  if (includeNumbers) chars += '0123456789'
  if (includeSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?'
  
  if (chars.length === 0) {
    throw new Error('At least one character type must be included')
  }
  
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  
  return result
}
