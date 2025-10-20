// ===========================================
// Theme Context
// ===========================================

import React, { createContext, useContext, ReactNode } from 'react'
import { useTheme } from '../hooks/useTheme'
import type { Theme } from '../types/ui'

interface ThemeContextType {
  theme: string
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  primaryColor: string
  setPrimaryColor: (color: string) => void
  isDark: boolean
  isLight: boolean
  availableColors: Array<{ name: string; color: string; label: string }>
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const theme = useTheme()

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useThemeContext = (): ThemeContextType => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useThemeContext must be used within a ThemeProvider')
  }
  return context
}

// Higher-order component for theme
export const withTheme = <P extends object>(
  Component: React.ComponentType<P>
): React.ComponentType<P> => {
  return (props: P) => {
    const theme = useThemeContext()
    return <Component {...props} theme={theme} />
  }
}

// Hook for theme-aware styling
export const useThemeStyles = () => {
  const { theme, isDark, primaryColor } = useThemeContext()
  
  return {
    theme,
    isDark,
    primaryColor,
    // Common theme-aware classes
    background: isDark ? 'bg-gray-900' : 'bg-white',
    text: isDark ? 'text-white' : 'text-gray-900',
    textSecondary: isDark ? 'text-gray-300' : 'text-gray-600',
    border: isDark ? 'border-gray-700' : 'border-gray-200',
    card: isDark ? 'bg-gray-800' : 'bg-white',
    input: isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900',
    button: {
      primary: `bg-${primaryColor}-500 hover:bg-${primaryColor}-600 text-white`,
      secondary: isDark ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900',
      danger: 'bg-red-500 hover:bg-red-600 text-white',
      success: 'bg-green-500 hover:bg-green-600 text-white',
      warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    }
  }
}
