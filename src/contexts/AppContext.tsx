// ===========================================
// Application Context
// ===========================================

import React, { createContext, useContext, ReactNode } from 'react'
import { useAppStore } from '../store/appStore'

interface AppContextType {
  // UI State
  sidebarOpen: boolean
  mobileMenuOpen: boolean
  isLoading: boolean
  currentPage: string
  breadcrumbs: Array<{ label: string; href?: string }>
  
  // Actions
  toggleSidebar: () => void
  toggleMobileMenu: () => void
  setCurrentPage: (page: string) => void
  setBreadcrumbs: (breadcrumbs: Array<{ label: string; href?: string }>) => void
  setLoading: (loading: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

interface AppProviderProps {
  children: ReactNode
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const app = useAppStore()

  return (
    <AppContext.Provider value={app}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}

// Higher-order component for app state
export const withApp = <P extends object>(
  Component: React.ComponentType<P>
): React.ComponentType<P> => {
  return (props: P) => {
    const app = useAppContext()
    return <Component {...props} app={app} />
  }
}

// Hook for app helpers
export const useAppHelpers = () => {
  const {
    sidebarOpen,
    mobileMenuOpen,
    isLoading,
    currentPage,
    breadcrumbs,
    toggleSidebar,
    toggleMobileMenu,
    setCurrentPage,
    setBreadcrumbs,
    setLoading
  } = useAppContext()
  
  return {
    // UI state
    sidebarOpen,
    mobileMenuOpen,
    isLoading,
    currentPage,
    breadcrumbs,
    
    // Actions
    toggleSidebar,
    toggleMobileMenu,
    setCurrentPage,
    setBreadcrumbs,
    setLoading,
    
    // Helpers
    showLoading: () => setLoading(true),
    hideLoading: () => setLoading(false),
    
    // Breadcrumb helpers
    addBreadcrumb: (label: string, href?: string) => {
      const newBreadcrumbs = [...breadcrumbs, { label, href }]
      setBreadcrumbs(newBreadcrumbs)
    },
    
    removeBreadcrumb: (index: number) => {
      const newBreadcrumbs = breadcrumbs.filter((_, i) => i !== index)
      setBreadcrumbs(newBreadcrumbs)
    },
    
    clearBreadcrumbs: () => setBreadcrumbs([]),
    
    // Navigation helpers
    navigateToPage: (page: string, breadcrumbLabel?: string) => {
      setCurrentPage(page)
      if (breadcrumbLabel) {
        addBreadcrumb(breadcrumbLabel)
      }
    },
    
    // Mobile helpers
    closeMobileMenu: () => {
      if (mobileMenuOpen) {
        toggleMobileMenu()
      }
    },
    
    // Responsive helpers
    isMobile: () => window.innerWidth < 768,
    isTablet: () => window.innerWidth >= 768 && window.innerWidth < 1024,
    isDesktop: () => window.innerWidth >= 1024
  }
}
