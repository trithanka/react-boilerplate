import { useThemeStore, themeColors } from '../store/themeStore'

// Custom hook for theme management
export const useTheme = () => {
  const {
    theme,
    primaryColor,
    fontSize,
    setTheme,
    setPrimaryColor,
    setFontSize,
    toggleTheme
  } = useThemeStore()

  return {
    // State
    theme,
    primaryColor,
    fontSize,
    
    // Actions
    setTheme,
    setPrimaryColor,
    setFontSize,
    toggleTheme,
    
    // Computed values
    isDark: theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches),
    isLight: theme === 'light' || (theme === 'system' && !window.matchMedia('(prefers-color-scheme: dark)').matches),
    
    // Available options
    availableColors: Object.entries(themeColors).map(([name, color]) => ({
      name,
      color,
      label: name.charAt(0).toUpperCase() + name.slice(1)
    })),
    
    fontSizeOptions: [
      { value: 'small', label: 'Small' },
      { value: 'medium', label: 'Medium' },
      { value: 'large', label: 'Large' }
    ]
  }
}
