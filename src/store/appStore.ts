import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

// Types
export interface AppState {
  // UI State
  sidebarOpen: boolean
  mobileMenuOpen: boolean
  notifications: Notification[]
  
  // App State
  isLoading: boolean
  currentPage: string
  breadcrumbs: Breadcrumb[]
  
  // Actions
  toggleSidebar: () => void
  toggleMobileMenu: () => void
  setCurrentPage: (page: string) => void
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
  setLoading: (loading: boolean) => void
}

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
  timestamp: string
}

export interface Breadcrumb {
  label: string
  path: string
  active?: boolean
}

export const useAppStore = create<AppState>()(
  devtools(
    (set, get) => ({
      // Initial state
      sidebarOpen: true,
      mobileMenuOpen: false,
      notifications: [],
      isLoading: false,
      currentPage: 'Home',
      breadcrumbs: [],

      // Toggle sidebar
      toggleSidebar: () => {
        set((state) => ({ sidebarOpen: !state.sidebarOpen }))
      },

      // Toggle mobile menu
      toggleMobileMenu: () => {
        set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen }))
      },

      // Set current page
      setCurrentPage: (page) => {
        set({ currentPage: page })
      },

      // Add notification
      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: Date.now().toString(),
          timestamp: new Date().toISOString()
        }
        
        set((state) => ({
          notifications: [...state.notifications, newNotification]
        }))

        // Auto remove notification after duration
        if (notification.duration) {
          setTimeout(() => {
            get().removeNotification(newNotification.id)
          }, notification.duration)
        }
      },

      // Remove notification
      removeNotification: (id) => {
        set((state) => ({
          notifications: state.notifications.filter(n => n.id !== id)
        }))
      },

      // Clear all notifications
      clearNotifications: () => {
        set({ notifications: [] })
      },

      // Set loading state
      setLoading: (loading) => {
        set({ isLoading: loading })
      }
    }),
    { name: 'app-store' }
  )
)
