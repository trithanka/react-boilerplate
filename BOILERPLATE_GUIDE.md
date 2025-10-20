# 🚀 React Boilerplate Complete Guide

## 📁 **Folder Structure & Purpose**

```
src/
├── 📱 App.tsx                    # Main app component with providers
├── 🎨 assets/                    # Static assets (images, icons, etc.)
├── 🧩 components/                # Reusable UI components
│   ├── auth/                     # Authentication components
│   │   ├── AuthModal.tsx         # Login/Register modal
│   │   ├── LoginForm.tsx         # Login form component
│   │   └── RegisterForm.tsx      # Registration form component
│   ├── general/                  # General purpose components
│   │   ├── NotificationToast.tsx # Toast notification system
│   │   ├── ThemeToggle.tsx       # Theme switcher component
│   │   └── UserProfile.tsx       # User profile display
│   └── layouts/                  # Layout components
│       └── header.tsx            # Navigation header
├── 🌐 contexts/                  # React contexts (currently empty)
├── 🎣 hooks/                     # Custom React hooks
│   ├── api/                      # API-related hooks
│   │   ├── useAuth.ts            # Authentication hook
│   │   └── index.ts              # API hooks exports
│   ├── useAuth.ts                # Legacy auth hook (Zustand)
│   ├── useNotifications.ts       # Notification management hook
│   └── useTheme.ts               # Theme management hook
├── 📚 lib/                       # Core libraries and utilities
│   ├── api/                      # API layer
│   │   ├── auth.ts               # Authentication API endpoints
│   │   ├── client.ts             # Axios client configuration
│   │   ├── index.ts              # API exports
│   │   ├── mockAuth.ts           # Mock authentication API
│   │   ├── mockServer.ts         # Mock server implementation
│   │   ├── types.ts              # API type definitions
│   │   └── README.md             # API documentation
│   └── query/                    # TanStack Query setup
│       ├── providers.tsx         # Query provider component
│       └── queryClient.ts        # Query client configuration
├── 📄 pages/                     # Page components
│   ├── aboutUsPage.tsx           # About us page
│   ├── homePage.tsx              # Home page
│   └── dashboard/                # Dashboard pages
│       ├── dashboardIndexPage.tsx
│       └── userListPage.tsx
├── 🛣️ router/                    # Routing configuration
│   ├── paths.ts                  # Route path constants
│   └── Router.tsx                # Router setup
├── 🏪 store/                     # Zustand state management
│   ├── appStore.ts               # App-wide state
│   ├── themeStore.ts             # Theme state
│   ├── userStore.ts              # User state
│   ├── index.ts                  # Store exports
│   └── README.md                 # Store documentation
├── 📝 types/                     # Global TypeScript types
├── 🛠️ utils/                     # Utility functions
├── 🎨 index.css                  # Global styles
└── 🚀 main.tsx                   # App entry point
```

## 🎯 **How Each Folder Works**

### **1. 📱 App.tsx**
- **Purpose**: Main app component that wraps everything with providers
- **Contains**: QueryProvider, Router, global error boundaries
- **Usage**: Entry point for all providers

### **2. 🧩 components/**
- **Purpose**: Reusable UI components organized by feature
- **Structure**:
  - `auth/` - Authentication-related components
  - `general/` - General purpose components
  - `layouts/` - Layout and structural components

### **3. 🎣 hooks/**
- **Purpose**: Custom React hooks for business logic
- **Structure**:
  - `api/` - API-related hooks (TanStack Query)
  - Root level - Feature-specific hooks (Zustand)

### **4. 📚 lib/**
- **Purpose**: Core libraries and utilities
- **Structure**:
  - `api/` - Complete API layer
  - `query/` - TanStack Query configuration

### **5. 📄 pages/**
- **Purpose**: Page components for routing
- **Structure**: Organized by feature/route

### **6. 🛣️ router/**
- **Purpose**: Routing configuration and path constants
- **Contains**: Route definitions, path constants

### **7. 🏪 store/**
- **Purpose**: Global state management with Zustand
- **Structure**: Separate stores for different domains

## 🔌 **How to Add New APIs**

### **Step 1: Create API Service File**

Create a new file in `src/lib/api/` for your new API:

```typescript
// src/lib/api/google.ts
import { api } from './client'

// Define types for your API
export interface GoogleSearchResult {
  title: string
  link: string
  snippet: string
}

export interface GoogleSearchRequest {
  query: string
  limit?: number
}

// Create API functions
export const googleApi = {
  // Search function
  search: async (params: GoogleSearchRequest): Promise<GoogleSearchResult[]> => {
    return api.get<GoogleSearchResult[]>('/search', {
      params: {
        q: params.query,
        num: params.limit || 10
      }
    })
  },

  // Get search suggestions
  getSuggestions: async (query: string): Promise<string[]> => {
    return api.get<string[]>(`/suggestions?q=${query}`)
  },

  // Get trending searches
  getTrending: async (): Promise<string[]> => {
    return api.get<string[]>('/trending')
  }
}
```

### **Step 2: Add Types to types.ts**

```typescript
// src/lib/api/types.ts (add to existing file)

// Google API types
export interface GoogleSearchResult {
  title: string
  link: string
  snippet: string
}

export interface GoogleSearchRequest {
  query: string
  limit?: number
}
```

### **Step 3: Create Custom Hook**

```typescript
// src/hooks/api/useGoogle.ts
import { useQuery, useMutation } from '@tanstack/react-query'
import { googleApi } from '../../lib/api/google'
import { queryKeys } from '../../lib/api'

export const useGoogle = () => {
  // Search query
  const useSearch = (query: string, enabled: boolean = true) => {
    return useQuery({
      queryKey: queryKeys.createQueryKey('google', 'search', query),
      queryFn: () => googleApi.search({ query }),
      enabled: enabled && query.length > 0,
      staleTime: 5 * 60 * 1000, // 5 minutes
    })
  }

  // Suggestions query
  const useSuggestions = (query: string) => {
    return useQuery({
      queryKey: queryKeys.createQueryKey('google', 'suggestions', query),
      queryFn: () => googleApi.getSuggestions(query),
      enabled: query.length > 2,
      staleTime: 10 * 60 * 1000, // 10 minutes
    })
  }

  // Trending searches
  const useTrending = () => {
    return useQuery({
      queryKey: queryKeys.createQueryKey('google', 'trending'),
      queryFn: googleApi.getTrending,
      staleTime: 30 * 60 * 1000, // 30 minutes
    })
  }

  return {
    useSearch,
    useSuggestions,
    useTrending,
  }
}
```

### **Step 4: Update API Exports**

```typescript
// src/lib/api/index.ts (add to existing file)
export { googleApi } from './google'
export type { GoogleSearchResult, GoogleSearchRequest } from './google'
```

### **Step 5: Update Hooks Exports**

```typescript
// src/hooks/api/index.ts (add to existing file)
export { useGoogle } from './useGoogle'
```

### **Step 6: Use in Components**

```typescript
// src/components/search/SearchComponent.tsx
import React, { useState } from 'react'
import { useGoogle } from '../../hooks/api/useGoogle'

const SearchComponent = () => {
  const [query, setQuery] = useState('')
  const { useSearch, useSuggestions } = useGoogle()
  
  const { data: results, isLoading, error } = useSearch(query)
  const { data: suggestions } = useSuggestions(query)

  return (
    <div className="search-container">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Google..."
        className="w-full p-3 border rounded-lg"
      />
      
      {suggestions && (
        <div className="suggestions">
          {suggestions.map((suggestion, index) => (
            <div key={index} className="suggestion-item">
              {suggestion}
            </div>
          ))}
        </div>
      )}
      
      {isLoading && <div>Searching...</div>}
      {error && <div>Error: {error.message}</div>}
      
      {results && (
        <div className="results">
          {results.map((result, index) => (
            <div key={index} className="result-item">
              <h3>{result.title}</h3>
              <p>{result.snippet}</p>
              <a href={result.link} target="_blank" rel="noopener noreferrer">
                {result.link}
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchComponent
```

## 🔧 **Configuration for New APIs**

### **1. Update Client Configuration**

```typescript
// src/lib/api/client.ts (add new base URL)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api'
const GOOGLE_API_URL = import.meta.env.VITE_GOOGLE_API_URL || 'https://google.com'

// Create separate client for Google API
export const googleClient = axios.create({
  baseURL: GOOGLE_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})
```

### **2. Environment Variables**

```env
# .env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_GOOGLE_API_URL=https://google.com
```

### **3. Add to Query Keys**

```typescript
// src/lib/api/index.ts (update queryKeys)
export const queryKeys = {
  // Existing keys...
  google: {
    search: (query: string) => ['google', 'search', query] as const,
    suggestions: (query: string) => ['google', 'suggestions', query] as const,
    trending: ['google', 'trending'] as const,
  },
}
```

## 🎯 **Best Practices for Adding APIs**

### **1. File Organization**
- Create separate files for each API service
- Group related endpoints together
- Use consistent naming conventions

### **2. Type Safety**
- Define TypeScript interfaces for all API responses
- Use generic types for reusable patterns
- Export types for use in components

### **3. Error Handling**
- Implement consistent error handling
- Use try-catch blocks in API functions
- Handle different error types appropriately

### **4. Caching Strategy**
- Use appropriate stale times
- Implement cache invalidation
- Consider background refetching

### **5. Loading States**
- Provide loading indicators
- Handle empty states
- Show error messages

## 🚀 **Example: Complete Google API Integration**

Let me create a complete example for you:

```typescript
// 1. API Service (src/lib/api/google.ts)
import { api } from './client'

export interface GoogleSearchResult {
  title: string
  link: string
  snippet: string
}

export const googleApi = {
  search: async (query: string): Promise<GoogleSearchResult[]> => {
    return api.get<GoogleSearchResult[]>(`/search?q=${query}`)
  }
}

// 2. Custom Hook (src/hooks/api/useGoogle.ts)
import { useQuery } from '@tanstack/react-query'
import { googleApi } from '../../lib/api/google'

export const useGoogleSearch = (query: string) => {
  return useQuery({
    queryKey: ['google', 'search', query],
    queryFn: () => googleApi.search(query),
    enabled: query.length > 0,
  })
}

// 3. Component (src/components/search/GoogleSearch.tsx)
import React, { useState } from 'react'
import { useGoogleSearch } from '../../hooks/api/useGoogle'

const GoogleSearch = () => {
  const [query, setQuery] = useState('')
  const { data, isLoading, error } = useGoogleSearch(query)

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Google..."
      />
      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {error.message}</div>}
      {data && (
        <div>
          {data.map((result, index) => (
            <div key={index}>
              <h3>{result.title}</h3>
              <p>{result.snippet}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
```

## 📚 **Summary**

This boilerplate is designed to be **highly scalable** and **maintainable**:

1. **Clear separation of concerns** - Each folder has a specific purpose
2. **Type-safe API layer** - Full TypeScript support
3. **Reusable patterns** - Easy to add new APIs following the same structure
4. **Modern tooling** - TanStack Query, Zustand, Axios
5. **Production-ready** - Error handling, caching, loading states

You can now easily add any new API by following the patterns shown above! 🚀
