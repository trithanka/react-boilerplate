import React, { useState } from 'react'
import { useAuth } from '../../hooks/api/useAuth'
import { useNotifications } from '../../hooks/useNotifications'
import AuthModal from '../auth/AuthModal'

const UserProfile: React.FC = () => {
  const { 
    user, 
    isAuthenticated, 
    isLoading, 
    logout, 
    userName, 
    userAvatar,
    isAdmin 
  } = useAuth()
  
  const { notify } = useNotifications()
  const [showAuthModal, setShowAuthModal] = useState(false)

  const handleLogout = () => {
    logout()
    notify.success('Logged out', 'You have been successfully logged out')
  }

  const handleLoginClick = () => {
    setShowAuthModal(true)
  }

  if (isLoading) {
    return (
      <div className="flex items-center space-x-2">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
        <span className="text-sm text-gray-600">Loading...</span>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleLoginClick}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Login
          </button>
        </div>
        
        <AuthModal 
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          defaultMode="login"
        />
      </>
    )
  }

  return (
    <div className="flex items-center space-x-3">
      <div className="flex items-center space-x-2">
        <img
          src={userAvatar}
          alt={userName}
          className="w-8 h-8 rounded-full"
        />
        <div className="text-sm">
          <div className="font-medium">{userName}</div>
          {isAdmin && (
            <div className="text-xs text-blue-600">Admin</div>
          )}
        </div>
      </div>
      
      <button
        onClick={handleLogout}
        className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
      >
        Logout
      </button>
    </div>
  )
}

export default UserProfile
