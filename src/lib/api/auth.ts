import { api } from './client'
import { mockAuthApi } from './mockAuth'
import { AUTH } from './endpoints'
import type { LoginRequest, RegisterRequest, AuthResponse, User } from './types'

// Check if we should use mock API
const useMockApi = import.meta.env.VITE_USE_MOCK_API === 'true' || 
                   import.meta.env.DEV

// Environment configuration
const AUTH_TOKEN_KEY = import.meta.env.VITE_AUTH_TOKEN_KEY || 'auth_token'
const AUTH_REFRESH_KEY = import.meta.env.VITE_AUTH_REFRESH_KEY || 'auth_refresh_token'

// Authentication API endpoints
export const authApi = {
  // Login user
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    if (useMockApi) {
      const response = await mockAuthApi.login(credentials)
      
      // Store token in localStorage
      if (response.token) {
        localStorage.setItem(AUTH_TOKEN_KEY, response.token)
      }
      
      return response
    }
    
    const response = await api.post<AuthResponse>(AUTH.LOGIN, credentials)
    
    // Store token in localStorage
    if (response.token) {
      localStorage.setItem('auth_token', response.token)
    }
    
    return response
  },

  // Register new user
  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    if (useMockApi) {
      const response = await mockAuthApi.register(userData)
      
      // Store token in localStorage
      if (response.token) {
        localStorage.setItem(AUTH_TOKEN_KEY, response.token)
      }
      
      return response
    }
    
    const response = await api.post<AuthResponse>(AUTH.REGISTER, userData)
    
    // Store token in localStorage
    if (response.token) {
      localStorage.setItem('auth_token', response.token)
    }
    
    return response
  },

  // Logout user
  logout: async (): Promise<void> => {
    if (useMockApi) {
      try {
        await mockAuthApi.logout()
      } finally {
    // Always clear local storage
    localStorage.removeItem(AUTH_TOKEN_KEY)
    localStorage.removeItem(AUTH_REFRESH_KEY)
      }
      return
    }
    
    try {
      await api.post(AUTH.LOGOUT)
    } finally {
      // Always clear local storage
      localStorage.removeItem(AUTH_TOKEN_KEY)
      localStorage.removeItem(AUTH_REFRESH_KEY)
    }
  },

  // Refresh token
  refreshToken: async (): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>(AUTH.REFRESH)
    
    if (response.token) {
      localStorage.setItem('auth_token', response.token)
    }
    
    return response
  },

  // Get current user profile
  getProfile: async (): Promise<User> => {
    if (useMockApi) {
      return mockAuthApi.getProfile()
    }
    
    return api.get<User>(AUTH.PROFILE)
  },

  // Update user profile
  updateProfile: async (data: Partial<User>): Promise<User> => {
    if (useMockApi) {
      return mockAuthApi.updateProfile(data)
    }
    
    return api.patch<User>(AUTH.PROFILE, data)
  },

  // Change password
  changePassword: async (data: { currentPassword: string; newPassword: string }): Promise<void> => {
    return api.post(AUTH.CHANGE_PASSWORD, data)
  },

  // Forgot password
  forgotPassword: async (email: string): Promise<void> => {
    return api.post(AUTH.FORGOT_PASSWORD, { email })
  },

  // Reset password
  resetPassword: async (data: { token: string; newPassword: string }): Promise<void> => {
    return api.post(AUTH.RESET_PASSWORD, data)
  },

  // Verify email
  verifyEmail: async (token: string): Promise<void> => {
    return api.post(AUTH.VERIFY_EMAIL, { token })
  },

  // Resend verification email
  resendVerification: async (): Promise<void> => {
    return api.post(AUTH.RESEND_VERIFICATION)
  }
}
