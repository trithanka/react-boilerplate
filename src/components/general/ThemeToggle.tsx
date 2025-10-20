import React from 'react'
import { useTheme } from '../../hooks/useTheme'

const ThemeToggle: React.FC = () => {
  const { theme, setTheme, toggleTheme, isDark } = useTheme()

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={toggleTheme}
        className={`
          p-2 rounded-lg transition-colors duration-200
          ${isDark 
            ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }
        `}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        {isDark ? '☀️' : '🌙'}
      </button>
      
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'system')}
        className={`
          px-3 py-1 rounded text-sm border
          ${isDark 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'bg-white border-gray-300 text-gray-700'
          }
        `}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </div>
  )
}

export default ThemeToggle
