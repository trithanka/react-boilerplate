import React, { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/api/useAuth'
import { useNotifications } from '../../hooks/useNotifications'
import { useTheme } from '../../hooks/useTheme'
import { useAppStore } from '../../store/appStore'
import AuthModal from '../../components/auth/AuthModal'
import NotificationToast from '../../components/general/NotificationToast'
import ThemeToggle from '../../components/general/ThemeToggle'
import UserProfile from '../../components/general/UserProfile'

const DashboardIndexPage: React.FC = () => {
  // Hooks demonstration
  const { isAuthenticated, logout, isAdmin, userName, userEmail } = useAuth()
  const { notify, notifications, clearNotifications } = useNotifications()
  const { theme, setTheme, primaryColor, setPrimaryColor, isDark, availableColors } = useTheme()
  const { sidebarOpen, toggleSidebar, setCurrentPage, breadcrumbs } = useAppStore()
  
  // Local state
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [demoData, setDemoData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Set current page for breadcrumbs
  useEffect(() => {
    setCurrentPage('Dashboard')
  }, [setCurrentPage])

  // Demo data loading
  const loadDemoData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setDemoData([
        { id: 1, name: 'Feature 1', status: 'active', value: 100 },
        { id: 2, name: 'Feature 2', status: 'pending', value: 75 },
        { id: 3, name: 'Feature 3', status: 'completed', value: 50 },
      ])
      notify.success('Data Loaded', 'Demo data has been loaded successfully')
    } catch (error) {
      notify.error('Error', 'Failed to load demo data')
    } finally {
      setIsLoading(false)
    }
  }

  // Demo functions
  const handleLoginDemo = () => {
    setShowAuthModal(true)
  }

  const handleLogoutDemo = () => {
    logout()
    notify.info('Logged Out', 'You have been logged out successfully')
  }

  const handleNotificationDemo = () => {
    notify.success('Success!', 'This is a success notification')
    setTimeout(() => notify.error('Error!', 'This is an error notification'), 1000)
    setTimeout(() => notify.warning('Warning!', 'This is a warning notification'), 2000)
    setTimeout(() => notify.info('Info', 'This is an info notification'), 3000)
  }

  const handleThemeDemo = () => {
    const themes = ['light', 'dark', 'system']
    const currentIndex = themes.indexOf(theme)
    const nextTheme = themes[(currentIndex + 1) % themes.length]
    setTheme(nextTheme as any)
    notify.info('Theme Changed', `Theme changed to ${nextTheme}`)
  }

  const handleColorDemo = () => {
    const colors = availableColors
    const currentIndex = colors.findIndex(c => c.color === primaryColor)
    const nextColor = colors[(currentIndex + 1) % colors.length]
    setPrimaryColor(nextColor.color)
    notify.info('Color Changed', `Primary color changed to ${nextColor.label}`)
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              🚀 React Boilerplate Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Comprehensive demo showcasing all boilerplate features
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <UserProfile />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              {breadcrumbs.map((crumb, index) => (
                <li key={index} className="inline-flex items-center">
                  {index > 0 && <span className="mx-2 text-gray-400">/</span>}
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {crumb.label}
                  </span>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Authentication Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              🔐 Authentication
            </h3>
            <div className="space-y-3">
              {isAuthenticated ? (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Welcome, <strong>{userName}</strong>!
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Email: {userEmail}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Role: {isAdmin ? 'Admin' : 'User'}
                  </p>
                  <button
                    onClick={handleLogoutDemo}
                    className="mt-3 w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                  >
                    Logout Demo
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    Not logged in
                  </p>
                  <button
                    onClick={handleLoginDemo}
                    className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                  >
                    Login Demo
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Notifications Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              🔔 Notifications
            </h3>
            <div className="space-y-3">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Active notifications: {notifications.length}
              </p>
              <button
                onClick={handleNotificationDemo}
                className="w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
              >
                Test Notifications
              </button>
              {notifications.length > 0 && (
                <button
                  onClick={clearNotifications}
                  className="w-full px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* Theme Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              🎨 Theme & Colors
            </h3>
            <div className="space-y-3">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Current: {theme} theme
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Color: {primaryColor}
              </p>
              <button
                onClick={handleThemeDemo}
                className="w-full px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
              >
                Toggle Theme
              </button>
              <button
                onClick={handleColorDemo}
                className="w-full px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition-colors"
              >
                Change Color
              </button>
            </div>
          </div>

          {/* API Demo Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              🌐 API Integration
            </h3>
            <div className="space-y-3">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                TanStack Query + Axios
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Mock API: {import.meta.env.VITE_USE_MOCK_API ? 'Enabled' : 'Disabled'}
              </p>
              <button
                onClick={loadDemoData}
                disabled={isLoading}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Loading...' : 'Load Demo Data'}
              </button>
            </div>
          </div>

          {/* State Management Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              🗃️ State Management
            </h3>
            <div className="space-y-3">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Zustand stores active
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Sidebar: {sidebarOpen ? 'Open' : 'Closed'}
              </p>
              <button
                onClick={toggleSidebar}
                className="w-full px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
              >
                Toggle Sidebar
              </button>
            </div>
          </div>

          {/* Environment Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              ⚙️ Environment
            </h3>
            <div className="space-y-2">
              <p className="text-xs text-gray-600 dark:text-gray-300">
                API: {import.meta.env.VITE_API_BASE_URL}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Dev Mode: {import.meta.env.VITE_DEV_MODE ? 'Yes' : 'No'}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                App: {import.meta.env.VITE_APP_NAME}
              </p>
            </div>
          </div>
        </div>

        {/* Demo Data Table */}
        {demoData.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
              📊 Demo Data (API Integration)
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {demoData.map((item) => (
                    <tr key={item.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {item.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          item.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                          item.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                          'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {item.value}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
            🎯 Boilerplate Features Demonstrated
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">State Management</h4>
              <ul className="text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Zustand stores</li>
                <li>• Custom hooks</li>
                <li>• Persistent state</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">API Layer</h4>
              <ul className="text-gray-600 dark:text-gray-400 space-y-1">
                <li>• TanStack Query</li>
                <li>• Axios client</li>
                <li>• Mock API</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">UI/UX</h4>
              <ul className="text-gray-600 dark:text-gray-400 space-y-1">
                <li>• Tailwind CSS</li>
                <li>• Dark/Light theme</li>
                <li>• Notifications</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Development</h4>
              <ul className="text-gray-600 dark:text-gray-400 space-y-1">
                <li>• TypeScript</li>
                <li>• Environment config</li>
                <li>• Hot reload</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultMode="login"
      />
      
      <NotificationToast />
    </div>
  )
}

export default DashboardIndexPage