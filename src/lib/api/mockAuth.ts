// Mock authentication API that uses the mock server
import { mockApi } from './mockServer'
import type { LoginRequest, RegisterRequest, AuthResponse, User } from './types'

// Check if we should use mock API
const useMockApi = import.meta.env.VITE_USE_MOCK_API === 'true' || 
                   import.meta.env.DEV

export const mockAuthApi = {
  // Login
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    if (useMockApi) {
      return mockApi.login(credentials)
    }
    
    // Fallback to real API
    throw new Error('Real API not implemented yet')
  },

  // Register
  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    if (useMockApi) {
      return mockApi.register(userData)
    }
    
    // Fallback to real API
    throw new Error('Real API not implemented yet')
  },

  // Get profile
  getProfile: async (): Promise<User> => {
    if (useMockApi) {
      const token = localStorage.getItem('auth_token')
      return mockApi.getProfile(token || undefined)
    }
    
    // Fallback to real API
    throw new Error('Real API not implemented yet')
  },

  // Logout
  logout: async (): Promise<void> => {
    if (useMockApi) {
      const token = localStorage.getItem('auth_token')
      return mockApi.logout(token || undefined)
    }
    
    // Fallback to real API
    throw new Error('Real API not implemented yet')
  },

  // Update profile
  updateProfile: async (data: Partial<User>): Promise<User> => {
    if (useMockApi) {
      const token = localStorage.getItem('auth_token')
      return mockApi.updateProfile(data, token || undefined)
    }
    
    // Fallback to real API
    throw new Error('Real API not implemented yet')
  }
}
