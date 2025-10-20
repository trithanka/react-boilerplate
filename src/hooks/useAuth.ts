import { useUserStore } from '../store/userStore'

// Custom hook for authentication
export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    register,
    updateProfile,
    clearError
  } = useUserStore()

  return {
    // State
    user,
    isAuthenticated,
    isLoading,
    error,
    
    // Actions
    login,
    logout,
    register,
    updateProfile,
    clearError,
    
    // Computed values
    isAdmin: user?.role === 'admin',
    isModerator: user?.role === 'moderator' || user?.role === 'admin',
    userName: user?.name || 'Guest',
    userEmail: user?.email || '',
    userAvatar: user?.avatar || 'https://via.placeholder.com/150'
  }
}
