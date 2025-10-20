# 📁 Complete Folder Structure & API Integration Guide

## 🎯 **Your Boilerplate Structure Explained**

```
src/
├── 📱 App.tsx                    # Main app with providers (QueryProvider, Router)
├── 🎨 assets/                    # Static assets (images, icons, fonts)
├── 🧩 components/                # Reusable UI components
│   ├── auth/                     # 🔐 Authentication components
│   │   ├── AuthModal.tsx         # Login/Register modal
│   │   ├── LoginForm.tsx         # Login form with validation
│   │   └── RegisterForm.tsx      # Registration form
│   ├── general/                  # 🔧 General purpose components
│   │   ├── NotificationToast.tsx # Toast notification system
│   │   ├── ThemeToggle.tsx       # Theme switcher
│   │   └── UserProfile.tsx       # User profile display
│   ├── layouts/                  # 🏗️ Layout components
│   │   └── header.tsx            # Navigation header
│   └── search/                   # 🔍 Search components (NEW!)
│       └── GoogleSearch.tsx      # Google search integration
├── 🌐 contexts/                  # React contexts (empty, ready for use)
├── 🎣 hooks/                     # Custom React hooks
│   ├── api/                      # 🌐 API-related hooks
│   │   ├── useAuth.ts            # Authentication hook (TanStack Query)
│   │   ├── useGoogle.ts          # Google API hook (NEW!)
│   │   └── index.ts              # API hooks exports
│   ├── useAuth.ts                # Legacy auth hook (Zustand)
│   ├── useNotifications.ts       # Notification management
│   └── useTheme.ts               # Theme management
├── 📚 lib/                       # Core libraries and utilities
│   ├── api/                      # 🌐 Complete API layer
│   │   ├── auth.ts               # Authentication API endpoints
│   │   ├── client.ts             # Axios client configuration
│   │   ├── google.ts             # Google API service (NEW!)
│   │   ├── index.ts              # API exports and query keys
│   │   ├── mockAuth.ts           # Mock authentication API
│   │   ├── mockServer.ts         # Mock server implementation
│   │   ├── types.ts              # API type definitions
│   │   └── README.md             # API documentation
│   └── query/                    # 🔄 TanStack Query setup
│       ├── providers.tsx         # Query provider component
│       └── queryClient.ts        # Query client configuration
├── 📄 pages/                     # Page components
│   ├── aboutUsPage.tsx           # About us page
│   ├── homePage.tsx              # Home page with demos
│   └── dashboard/                # Dashboard pages
│       ├── dashboardIndexPage.tsx
│       └── userListPage.tsx
├── 🛣️ router/                    # Routing configuration
│   ├── paths.ts                  # Route path constants
│   └── Router.tsx                # Router setup with layouts
├── 🏪 store/                     # Zustand state management
│   ├── appStore.ts               # App-wide state (notifications, UI)
│   ├── themeStore.ts             # Theme state (light/dark/colors)
│   ├── userStore.ts              # User state (legacy, being replaced)
│   ├── index.ts                  # Store exports
│   └── README.md                 # Store documentation
├── 📝 types/                     # Global TypeScript types (empty, ready)
├── 🛠️ utils/                     # Utility functions (empty, ready)
├── 🎨 index.css                  # Global styles with Tailwind
└── 🚀 main.tsx                   # App entry point
```

## 🔌 **How to Add New APIs (Step-by-Step)**

### **Example: Adding a Weather API**

#### **Step 1: Create API Service**
```typescript
// src/lib/api/weather.ts
import { api } from './client'

export interface WeatherData {
  temperature: number
  humidity: number
  description: string
  city: string
}

export const weatherApi = {
  getCurrentWeather: async (city: string): Promise<WeatherData> => {
    return api.get<WeatherData>(`/weather/current?city=${city}`)
  },
  
  getForecast: async (city: string, days: number = 5): Promise<WeatherData[]> => {
    return api.get<WeatherData[]>(`/weather/forecast?city=${city}&days=${days}`)
  }
}
```

#### **Step 2: Add Types**
```typescript
// src/lib/api/types.ts (add to existing file)
export interface WeatherData {
  temperature: number
  humidity: number
  description: string
  city: string
}
```

#### **Step 3: Create Custom Hook**
```typescript
// src/hooks/api/useWeather.ts
import { useQuery } from '@tanstack/react-query'
import { weatherApi } from '../../lib/api/weather'
import { queryKeys } from '../../lib/api'

export const useWeather = () => {
  const useCurrentWeather = (city: string) => {
    return useQuery({
      queryKey: queryKeys.createQueryKey('weather', 'current', city),
      queryFn: () => weatherApi.getCurrentWeather(city),
      enabled: city.length > 0,
    })
  }

  return { useCurrentWeather }
}
```

#### **Step 4: Update Exports**
```typescript
// src/lib/api/index.ts (add to existing file)
export { weatherApi } from './weather'

// src/hooks/api/index.ts (add to existing file)
export { useWeather } from './useWeather'
```

#### **Step 5: Use in Component**
```typescript
// src/components/weather/WeatherWidget.tsx
import React from 'react'
import { useWeather } from '../../hooks/api/useWeather'

const WeatherWidget = ({ city }: { city: string }) => {
  const { useCurrentWeather } = useWeather()
  const { data, isLoading, error } = useCurrentWeather(city)

  if (isLoading) return <div>Loading weather...</div>
  if (error) return <div>Error loading weather</div>
  if (!data) return <div>No weather data</div>

  return (
    <div className="weather-widget">
      <h3>{data.city}</h3>
      <p>{data.temperature}°C</p>
      <p>{data.description}</p>
    </div>
  )
}
```

## 🎯 **Key Patterns in Your Boilerplate**

### **1. API Layer Pattern**
```
lib/api/
├── [service].ts          # API service functions
├── client.ts             # Axios configuration
├── types.ts              # TypeScript types
├── mock[Service].ts      # Mock implementation
└── index.ts              # Exports
```

### **2. Hooks Pattern**
```
hooks/api/
├── use[Service].ts       # Custom hook for service
└── index.ts              # Exports
```

### **3. Components Pattern**
```
components/
├── [feature]/            # Feature-specific components
│   └── [Component].tsx   # Individual component
└── general/              # General purpose components
```

### **4. State Management Pattern**
```
store/
├── [domain]Store.ts      # Domain-specific store
├── index.ts              # Exports
└── README.md             # Documentation
```

## 🚀 **Your Boilerplate Features**

### **✅ What's Already Working:**
- **Authentication System** (Login/Register with mock API)
- **Theme Management** (Light/Dark/System themes)
- **Notification System** (Toast notifications)
- **Google Search Integration** (Complete example)
- **State Management** (Zustand stores)
- **API Layer** (TanStack Query + Axios)
- **Routing** (React Router DOM v7)
- **TypeScript** (Full type safety)
- **Tailwind CSS** (Styling)

### **🔧 Ready to Add:**
- **New API Services** (Follow the patterns above)
- **New Pages** (Add to router)
- **New Components** (Organize by feature)
- **New Hooks** (Business logic)
- **New Stores** (Global state)

## 📊 **Current API Endpoints**

### **Authentication API:**
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/profile` - Get user profile
- `POST /auth/logout` - User logout

### **Google API (Mock):**
- `GET /search?q=query` - Search Google
- `GET /suggestions?q=query` - Get suggestions
- `GET /trending` - Get trending searches

## 🎉 **Ready to Scale!**

Your boilerplate is now **production-ready** and **highly scalable**:

1. **Clear Architecture** - Easy to understand and extend
2. **Type Safety** - Full TypeScript support
3. **Modern Stack** - Latest React patterns and tools
4. **API Ready** - Easy to add new APIs
5. **State Management** - Both local and global state
6. **UI Components** - Reusable and styled
7. **Routing** - Complete navigation system
8. **Testing Ready** - Structure supports testing

**You can now add any new API by following the patterns shown above!** 🚀
