
import { useAuth } from '../hooks/api/useAuth'
import { useNotifications } from '../hooks/useNotifications'
import { useTheme } from '../hooks/useTheme'
import AuthModal from '../components/auth/AuthModal'
import { useState } from 'react'

const HomePage = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const { notify } = useNotifications()
  const { theme, setTheme, primaryColor, setPrimaryColor, availableColors } = useTheme()
  const [showAuthModal, setShowAuthModal] = useState(false)

  const handleTestNotification = () => {
    notify.success('Test Success', 'This is a success notification!')
  }

  const handleTestError = () => {
    notify.error('Test Error', 'This is an error notification!')
  }

  const handleLoginClick = () => {
    setShowAuthModal(true)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          🚀 React + Zustand Boilerplate
        </h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Authentication Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Authentication</h2>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-4">
                Status: {isAuthenticated ? '✅ Logged In' : '❌ Not Logged In'}
              </p>
              {user && (
                <div className="mb-4">
                  <p><strong>Name:</strong> {user.name}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Role:</strong> {user.role}</p>
                </div>
              )}
              <div className="space-x-2">
                {!isAuthenticated ? (
                  <button
                    onClick={handleLoginClick}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    Login Demo
                  </button>
                ) : (
                  <button
                    onClick={() => logout()}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                  >
                    Logout
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Theme Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Theme Settings</h2>
            <div className="p-4 bg-gray-50 rounded-lg space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Theme: {theme}
                </label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'system')}
                  className="w-full p-2 border border-gray-300 rounded"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableColors.map(({ name, color, label }) => (
                    <button
                      key={name}
                      onClick={() => setPrimaryColor(color)}
                      className={`w-8 h-8 rounded-full border-2 ${
                        primaryColor === color ? 'border-gray-800' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                      title={label}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Test Notifications</h2>
          <div className="flex space-x-4">
            <button
              onClick={handleTestNotification}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              Success Notification
            </button>
            <button
              onClick={handleTestError}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
            >
              Error Notification
            </button>
            <button
              onClick={() => notify.warning('Warning', 'This is a warning!')}
              className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
            >
              Warning Notification
            </button>
            <button
              onClick={() => notify.info('Info', 'This is an info message!')}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              Info Notification
            </button>
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">✨ Features Included:</h3>
          <ul className="text-blue-700 space-y-1">
            <li>• Zustand state management with persistence</li>
            <li>• TanStack Query for API management</li>
            <li>• Axios HTTP client with interceptors</li>
            <li>• User authentication system (login/register)</li>
            <li>• API endpoint: <code className="bg-gray-200 px-1 rounded">skillmisiionassam/login</code></li>
            <li>• Theme switching (light/dark/system)</li>
            <li>• Toast notifications</li>
            <li>• TypeScript support</li>
            <li>• Tailwind CSS styling</li>
            <li>• React Router DOM v7</li>
          </ul>
        </div>
      </div>
      
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultMode="login"
      />
    </div>
  )
}

export default HomePage