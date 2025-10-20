// API Types for Authentication
export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  name: string
  username: string
  password: string
  confirmPassword?: string
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
}

export interface User {
  id: string
  name: string
  username: string
  email?: string
  avatar?: string
  role: 'user' | 'admin' | 'moderator'
  isActive: boolean
  createdAt: string
  updatedAt: string
  lastLogin?: string
}

export interface ApiError {
  message: string
  status?: number
  code?: string
  data?: any
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}
