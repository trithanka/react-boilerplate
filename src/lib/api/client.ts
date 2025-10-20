import axios from 'axios'

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://skillmisiionassam.com/api'
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT) || 10000 // 10 seconds
const API_RETRY_ATTEMPTS = Number(import.meta.env.VITE_API_RETRY_ATTEMPTS) || 3

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Log API configuration in development
if (import.meta.env.VITE_DEV_MODE === 'true') {
  console.log('🌐 API Configuration:', {
    baseURL: API_BASE_URL,
    timeout: API_TIMEOUT,
    retryAttempts: API_RETRY_ATTEMPTS,
    mockApi: import.meta.env.VITE_USE_MOCK_API,
  })
}

// Request interceptor for authentication
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage using environment variable
    const tokenKey = import.meta.env.VITE_AUTH_TOKEN_KEY || 'auth_token'
    const token = localStorage.getItem(tokenKey)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: any) => {
    return response
  },
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      const tokenKey = import.meta.env.VITE_AUTH_TOKEN_KEY || 'auth_token'
      const refreshKey = import.meta.env.VITE_AUTH_REFRESH_KEY || 'auth_refresh_token'
      localStorage.removeItem(tokenKey)
      localStorage.removeItem(refreshKey)
      window.location.href = '/login'
    }
    
    // Transform error to a consistent format
    const transformedError = {
      message: error.response?.data?.message || error.message || 'An error occurred',
      status: error.response?.status,
      code: error.code,
      data: error.response?.data,
    }
    
    return Promise.reject(transformedError)
  }
)

// Generic API methods
export const api = {
  get: <T = any>(url: string, config?: any): Promise<T> =>
    apiClient.get(url, config).then((res: any) => res.data),
    
  post: <T = any>(url: string, data?: any, config?: any): Promise<T> =>
    apiClient.post(url, data, config).then((res: any) => res.data),
    
  put: <T = any>(url: string, data?: any, config?: any): Promise<T> =>
    apiClient.put(url, data, config).then((res: any) => res.data),
    
  patch: <T = any>(url: string, data?: any, config?: any): Promise<T> =>
    apiClient.patch(url, data, config).then((res: any) => res.data),
    
  delete: <T = any>(url: string, config?: any): Promise<T> =>
    apiClient.delete(url, config).then((res: any) => res.data),
}

// Export types
export type ApiError = {
  message: string
  status?: number
  code?: string
  data?: any
}

export type ApiResponse<T> = {
  data: T
  message?: string
  success: boolean
}
