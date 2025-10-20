// ===========================================
// Notification Context
// ===========================================

import React, { createContext, useContext, ReactNode } from 'react'
import { useNotifications } from '../hooks/useNotifications'
import type { Notification } from '../store/appStore'

interface NotificationContextType {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
  notify: {
    success: (title: string, message: string, duration?: number) => void
    error: (title: string, message: string, duration?: number) => void
    warning: (title: string, message: string, duration?: number) => void
    info: (title: string, message: string, duration?: number) => void
  }
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface NotificationProviderProps {
  children: ReactNode
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const notifications = useNotifications()

  return (
    <NotificationContext.Provider value={notifications}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotificationContext = (): NotificationContextType => {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotificationContext must be used within a NotificationProvider')
  }
  return context
}

// Higher-order component for notifications
export const withNotifications = <P extends object>(
  Component: React.ComponentType<P>
): React.ComponentType<P> => {
  return (props: P) => {
    const notifications = useNotificationContext()
    return <Component {...props} notifications={notifications} />
  }
}

// Hook for notification helpers
export const useNotificationHelpers = () => {
  const { notify } = useNotificationContext()
  
  return {
    // Success notifications
    showSuccess: (message: string, title = 'Success') => {
      notify.success(title, message)
    },
    
    // Error notifications
    showError: (message: string, title = 'Error') => {
      notify.error(title, message)
    },
    
    // Warning notifications
    showWarning: (message: string, title = 'Warning') => {
      notify.warning(title, message)
    },
    
    // Info notifications
    showInfo: (message: string, title = 'Info') => {
      notify.info(title, message)
    },
    
    // API error handler
    handleApiError: (error: any, defaultMessage = 'An error occurred') => {
      const message = error?.message || error?.data?.message || defaultMessage
      notify.error('API Error', message)
    },
    
    // Form validation error
    handleValidationError: (errors: Record<string, string>) => {
      const firstError = Object.values(errors)[0]
      if (firstError) {
        notify.error('Validation Error', firstError)
      }
    },
    
    // Network error
    handleNetworkError: () => {
      notify.error('Network Error', 'Please check your internet connection')
    },
    
    // Permission denied
    handlePermissionError: () => {
      notify.error('Permission Denied', 'You do not have permission to perform this action')
    }
  }
}
