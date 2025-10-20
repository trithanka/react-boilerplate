import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authApi } from '../../lib/api/auth'
import { queryKeys } from '../../lib/api'
import type { LoginRequest, RegisterRequest, User } from '../../lib/api/types'

// Custom hook for authentication with TanStack Query
export const useAuth = () => {
  const queryClient = useQueryClient()

  // Get current user profile
  const {
    data: user,
    isLoading: isProfileLoading,
    error: profileError,
    refetch: refetchProfile,
  } = useQuery({
    queryKey: queryKeys.auth.profile,
    queryFn: authApi.getProfile,
    enabled: !!localStorage.getItem('auth_token'), // Only fetch if token exists
    retry: false, // Don't retry on auth failures
  })

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      // Invalidate and refetch user profile
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile })
      
      // Set user data in query cache
      queryClient.setQueryData(queryKeys.auth.profile, data.user)
    },
    onError: (error) => {
      console.error('Login failed:', error)
    },
  })

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      // Invalidate and refetch user profile
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile })
      
      // Set user data in query cache
      queryClient.setQueryData(queryKeys.auth.profile, data.user)
    },
    onError: (error) => {
      console.error('Registration failed:', error)
    },
  })

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      // Clear all cached data
      queryClient.clear()
      
      // Remove token from localStorage
      localStorage.removeItem('auth_token')
    },
    onError: () => {
      // Even if logout fails on server, clear local data
      queryClient.clear()
      localStorage.removeItem('auth_token')
    },
  })

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: authApi.updateProfile,
    onSuccess: (updatedUser) => {
      // Update user data in cache
      queryClient.setQueryData(queryKeys.auth.profile, updatedUser)
    },
  })

  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: authApi.changePassword,
  })

  // Computed values
  const isAuthenticated = !!user && !!localStorage.getItem('auth_token')
  const isLoading = isProfileLoading || loginMutation.isPending || registerMutation.isPending
  const error = profileError || loginMutation.error || registerMutation.error

  return {
    // State
    user,
    isAuthenticated,
    isLoading,
    error,
    
    // Actions
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: logoutMutation.mutate,
    updateProfile: updateProfileMutation.mutate,
    changePassword: changePasswordMutation.mutate,
    refetchProfile,
    
    // Mutation states
    isLoginPending: loginMutation.isPending,
    isRegisterPending: registerMutation.isPending,
    isLogoutPending: logoutMutation.isPending,
    isUpdatePending: updateProfileMutation.isPending,
    isChangePasswordPending: changePasswordMutation.isPending,
    
    // Computed values
    isAdmin: user?.role === 'admin',
    isModerator: user?.role === 'moderator' || user?.role === 'admin',
    userName: user?.name || 'Guest',
    userEmail: user?.email || '',
    userAvatar: user?.avatar || 'https://via.placeholder.com/150',
  }
}
