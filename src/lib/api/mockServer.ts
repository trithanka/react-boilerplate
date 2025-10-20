// Mock API server for development and testing
// This simulates a real backend API

import type { LoginRequest, RegisterRequest, AuthResponse, User } from './types'

// Mock users database
const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    username: 'johndoe',
    email: 'john@example.com',
    avatar: 'https://via.placeholder.com/150',
    role: 'admin',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Jane Smith',
    username: 'janesmith',
    email: 'jane@example.com',
    avatar: 'https://via.placeholder.com/150',
    role: 'user',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
]

// Mock tokens
const mockTokens = new Map<string, string>()

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Mock API functions
export const mockApi = {
  // Login
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    await delay(1000) // Simulate network delay
    
    const user = mockUsers.find(u => u.username === credentials.username)
    
    if (!user || credentials.password !== 'password') {
      throw {
        message: 'Invalid username or password',
        status: 401,
        code: 'INVALID_CREDENTIALS'
      }
    }
    
    const token = `mock_token_${user.id}_${Date.now()}`
    mockTokens.set(token, user.id)
    
    return {
      user,
      token,
      refreshToken: `refresh_${token}`
    }
  },

  // Register
  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    await delay(1200) // Simulate network delay
    
    // Check if username already exists
    const existingUser = mockUsers.find(u => u.username === userData.username)
    if (existingUser) {
      throw {
        message: 'Username already exists',
        status: 409,
        code: 'USERNAME_EXISTS'
      }
    }
    
    // Create new user
    const newUser: User = {
      id: (mockUsers.length + 1).toString(),
      name: userData.name,
      username: userData.username,
      email: `${userData.username}@example.com`,
      avatar: 'https://via.placeholder.com/150',
      role: 'user',
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    mockUsers.push(newUser)
    
    const token = `mock_token_${newUser.id}_${Date.now()}`
    mockTokens.set(token, newUser.id)
    
    return {
      user: newUser,
      token,
      refreshToken: `refresh_${token}`
    }
  },

  // Get profile
  getProfile: async (token?: string): Promise<User> => {
    await delay(500)
    
    if (!token) {
      throw {
        message: 'No token provided',
        status: 401,
        code: 'NO_TOKEN'
      }
    }
    
    const userId = mockTokens.get(token)
    if (!userId) {
      throw {
        message: 'Invalid token',
        status: 401,
        code: 'INVALID_TOKEN'
      }
    }
    
    const user = mockUsers.find(u => u.id === userId)
    if (!user) {
      throw {
        message: 'User not found',
        status: 404,
        code: 'USER_NOT_FOUND'
      }
    }
    
    return user
  },

  // Logout
  logout: async (token?: string): Promise<void> => {
    await delay(300)
    
    if (token) {
      mockTokens.delete(token)
    }
  },

  // Update profile
  updateProfile: async (data: Partial<User>, token?: string): Promise<User> => {
    await delay(800)
    
    if (!token) {
      throw {
        message: 'No token provided',
        status: 401,
        code: 'NO_TOKEN'
      }
    }
    
    const userId = mockTokens.get(token)
    if (!userId) {
      throw {
        message: 'Invalid token',
        status: 401,
        code: 'INVALID_TOKEN'
      }
    }
    
    const userIndex = mockUsers.findIndex(u => u.id === userId)
    if (userIndex === -1) {
      throw {
        message: 'User not found',
        status: 404,
        code: 'USER_NOT_FOUND'
      }
    }
    
    // Update user
    mockUsers[userIndex] = {
      ...mockUsers[userIndex],
      ...data,
      updatedAt: new Date().toISOString()
    }
    
    return mockUsers[userIndex]
  }
}

// Export for testing
export { mockUsers, mockTokens }
