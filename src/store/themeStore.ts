import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

// Types
export interface ThemeState {
  // Theme state
  theme: 'light' | 'dark' | 'system'
  primaryColor: string
  fontSize: 'small' | 'medium' | 'large'
  
  // Actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  setPrimaryColor: (color: string) => void
  setFontSize: (size: 'small' | 'medium' | 'large') => void
  toggleTheme: () => void
}

// Theme colors
export const themeColors = {
  blue: '#3b82f6',
  green: '#10b981',
  purple: '#8b5cf6',
  red: '#ef4444',
  orange: '#f97316',
  pink: '#ec4899',
  indigo: '#6366f1',
  teal: '#14b8a6'
} as const

export const useThemeStore = create<ThemeState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        theme: 'system',
        primaryColor: themeColors.blue,
        fontSize: 'medium',

        // Set theme
        setTheme: (theme) => {
          set({ theme })
          applyTheme(theme)
        },

        // Set primary color
        setPrimaryColor: (color) => {
          set({ primaryColor: color })
          applyPrimaryColor(color)
        },

        // Set font size
        setFontSize: (size) => {
          set({ fontSize: size })
          applyFontSize(size)
        },

        // Toggle between light and dark
        toggleTheme: () => {
          const { theme } = get()
          const newTheme = theme === 'light' ? 'dark' : 'light'
          set({ theme: newTheme })
          applyTheme(newTheme)
        }
      }),
      {
        name: 'theme-storage',
        onRehydrateStorage: () => (state) => {
          if (state) {
            applyTheme(state.theme)
            applyPrimaryColor(state.primaryColor)
            applyFontSize(state.fontSize)
          }
        }
      }
    ),
    { name: 'theme-store' }
  )
)

// Helper functions to apply theme changes
function applyTheme(theme: 'light' | 'dark' | 'system') {
  const root = document.documentElement
  
  if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    root.classList.toggle('dark', prefersDark)
  } else {
    root.classList.toggle('dark', theme === 'dark')
  }
}

function applyPrimaryColor(color: string) {
  const root = document.documentElement
  root.style.setProperty('--primary-color', color)
}

function applyFontSize(size: 'small' | 'medium' | 'large') {
  const root = document.documentElement
  const sizes = {
    small: '14px',
    medium: '16px',
    large: '18px'
  }
  root.style.setProperty('--base-font-size', sizes[size])
}
