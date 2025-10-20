// ===========================================
// Authentication Context
// ===========================================

import React, { createContext, useContext, ReactNode } from 'react'
import { useAuth } from '../hooks/api/useAuth'
import type { AuthContextType } from '../types/auth'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const auth = useAuth()

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}

// Higher-order component for authentication
export const withAuth = <P extends object>(
  Component: React.ComponentType<P>
): React.ComponentType<P> => {
  return (props: P) => {
    const auth = useAuthContext()
    return <Component {...props} auth={auth} />
  }
}

// Hook for protected routes
export const useRequireAuth = () => {
  const { isAuthenticated, isLoading } = useAuthContext()
  
  if (isLoading) {
    return { loading: true, authenticated: false }
  }
  
  if (!isAuthenticated) {
    return { loading: false, authenticated: false }
  }
  
  return { loading: false, authenticated: true }
}
