# Zustand State Management Setup

This directory contains the Zustand state management setup for the React boilerplate.

## 📁 Structure

```
src/store/
├── index.ts          # Main exports
├── userStore.ts      # User authentication state
├── appStore.ts       # App-wide UI state
├── themeStore.ts     # Theme and styling state
└── README.md         # This file
```

## 🏪 Stores Overview

### 1. User Store (`userStore.ts`)
Manages user authentication and profile data.

**Features:**
- User login/logout
- User registration
- Profile updates
- Persistent storage (localStorage)
- Loading states
- Error handling

**Usage:**
```tsx
import { useUserStore } from '../store/userStore'

function Component() {
  const { user, isAuthenticated, login, logout } = useUserStore()
  // ...
}
```

### 2. App Store (`appStore.ts`)
Manages application-wide UI state.

**Features:**
- Sidebar toggle
- Mobile menu state
- Notifications system
- Loading states
- Breadcrumbs
- Current page tracking

**Usage:**
```tsx
import { useAppStore } from '../store/appStore'

function Component() {
  const { sidebarOpen, toggleSidebar, addNotification } = useAppStore()
  // ...
}
```

### 3. Theme Store (`themeStore.ts`)
Manages theme and styling preferences.

**Features:**
- Light/Dark/System theme switching
- Primary color customization
- Font size settings
- Persistent storage
- CSS variable updates

**Usage:**
```tsx
import { useThemeStore } from '../store/themeStore'

function Component() {
  const { theme, setTheme, primaryColor, setPrimaryColor } = useThemeStore()
  // ...
}
```

## 🎣 Custom Hooks

### `useAuth` Hook
Simplified authentication hook with computed values.

```tsx
import { useAuth } from '../hooks/useAuth'

function Component() {
  const { 
    user, 
    isAuthenticated, 
    isAdmin, 
    userName, 
    login, 
    logout 
  } = useAuth()
  // ...
}
```

### `useNotifications` Hook
Simplified notification management.

```tsx
import { useNotifications } from '../hooks/useNotifications'

function Component() {
  const { notify, notifications, removeNotification } = useNotifications()
  
  const handleClick = () => {
    notify.success('Success!', 'Operation completed successfully')
  }
  // ...
}
```

### `useTheme` Hook
Simplified theme management.

```tsx
import { useTheme } from '../hooks/useTheme'

function Component() {
  const { 
    theme, 
    setTheme, 
    primaryColor, 
    setPrimaryColor, 
    availableColors 
  } = useTheme()
  // ...
}
```

## 🔧 Installation

```bash
npm install zustand
```

## 🚀 Features

- ✅ **TypeScript Support**: Full type safety
- ✅ **Persistence**: Automatic localStorage sync
- ✅ **DevTools**: Redux DevTools integration
- ✅ **Minimal Boilerplate**: Clean, simple API
- ✅ **Performance**: Optimized re-renders
- ✅ **Middleware**: DevTools and persistence
- ✅ **Custom Hooks**: Simplified usage patterns

## 📝 Best Practices

1. **Keep stores focused**: Each store should handle a specific domain
2. **Use custom hooks**: Wrap store usage in custom hooks for better DX
3. **Type everything**: Always define TypeScript interfaces
4. **Persist selectively**: Only persist necessary data
5. **Handle errors**: Always include error states in your stores

## 🔄 Migration from Redux

If migrating from Redux Toolkit:

1. Replace `useSelector` with direct store access
2. Replace `useDispatch` with direct action calls
3. Remove Redux boilerplate (reducers, actions, etc.)
4. Update TypeScript types
5. Test thoroughly

## 🐛 Troubleshooting

### Common Issues:

1. **Store not updating**: Check if you're using the correct store selector
2. **Persistence not working**: Verify localStorage is available
3. **TypeScript errors**: Ensure all interfaces are properly defined
4. **DevTools not showing**: Check if devtools middleware is properly configured

## 📚 Resources

- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Zustand TypeScript Guide](https://github.com/pmndrs/zustand#typescript)
- [Zustand DevTools](https://github.com/pmndrs/zustand#devtools)
