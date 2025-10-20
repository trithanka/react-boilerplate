import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

// Types
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin' | 'moderator'
  createdAt: string
  lastLogin?: string
}

export interface UserState {
  // State
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  
  // Actions
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (userData: Omit<User, 'id' | 'createdAt'>) => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  clearError: () => void
  setLoading: (loading: boolean) => void
}

export const useUserStore = create<UserState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,

        // Login action
        login: async (email, _password) => {
          set({ isLoading: true, error: null })
          try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            // Mock user data (replace with actual API call)
            const mockUser: User = {
              id: '1',
              name: 'John Doe',
              email,
              avatar: 'https://via.placeholder.com/150',
              role: 'user',
              createdAt: new Date().toISOString(),
              lastLogin: new Date().toISOString()
            }
            
            set({ 
              user: mockUser, 
              isAuthenticated: true, 
              isLoading: false 
            })
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : 'Login failed',
              isLoading: false 
            })
            throw error
          }
        },

        // Logout action
        logout: () => {
          set({ 
            user: null, 
            isAuthenticated: false, 
            error: null 
          })
        },

        // Register action
        register: async (userData) => {
          set({ isLoading: true, error: null })
          try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            const newUser: User = {
              ...userData,
              id: Date.now().toString(),
              createdAt: new Date().toISOString()
            }
            
            set({ 
              user: newUser, 
              isAuthenticated: true, 
              isLoading: false 
            })
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : 'Registration failed',
              isLoading: false 
            })
            throw error
          }
        },

        // Update profile action
        updateProfile: async (data) => {
          const { user } = get()
          if (!user) return

          set({ isLoading: true, error: null })
          try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500))
            
            set({ 
              user: { ...user, ...data },
              isLoading: false 
            })
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : 'Update failed',
              isLoading: false 
            })
            throw error
          }
        },

        // Clear error action
        clearError: () => set({ error: null }),

        // Set loading action
        setLoading: (loading) => set({ isLoading: loading })
      }),
      {
        name: 'user-storage', // localStorage key
        partialize: (state) => ({ 
          user: state.user, 
          isAuthenticated: state.isAuthenticated 
        }) // Only persist user and auth state
      }
    ),
    { name: 'user-store' } // DevTools name
  )
)
