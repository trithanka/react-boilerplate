import { useAppStore } from '../store/appStore'

// Custom hook for notifications
export const useNotifications = () => {
  const {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications
  } = useAppStore()

  // Helper functions for different notification types
  const notify = {
    success: (title: string, message: string, duration = 5000) => {
      addNotification({ 
        type: 'success', 
        title, 
        message, 
        duration,
        timestamp: new Date().toISOString()
      })
    },
    
    error: (title: string, message: string, duration = 7000) => {
      addNotification({ 
        type: 'error', 
        title, 
        message, 
        duration,
        timestamp: new Date().toISOString()
      })
    },
    
    warning: (title: string, message: string, duration = 6000) => {
      addNotification({ 
        type: 'warning', 
        title, 
        message, 
        duration,
        timestamp: new Date().toISOString()
      })
    },
    
    info: (title: string, message: string, duration = 5000) => {
      addNotification({ 
        type: 'info', 
        title, 
        message, 
        duration,
        timestamp: new Date().toISOString()
      })
    }
  }

  return {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
    notify
  }
}
