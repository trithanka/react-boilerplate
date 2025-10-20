# API Layer Documentation

This directory contains the complete API layer setup with TanStack Query + Axios for the React boilerplate.

## 📁 Structure

```
src/lib/api/
├── client.ts          # Axios client configuration
├── types.ts           # TypeScript types
├── auth.ts            # Authentication API endpoints
├── mockServer.ts      # Mock API server for development
├── mockAuth.ts        # Mock authentication API
├── index.ts           # Main exports
└── README.md          # This file
```

## 🚀 Features

### ✅ **Production-Ready API Layer**
- **TanStack Query** for data fetching and caching
- **Axios** HTTP client with interceptors
- **TypeScript** support with full type safety
- **Error handling** with consistent error format
- **Authentication** with JWT token management
- **Mock API** for development and testing
- **DevTools** integration for debugging

### 🔧 **API Client Features**
- **Request/Response interceptors**
- **Automatic token management**
- **Error transformation**
- **Timeout configuration**
- **Base URL configuration**

### 🎯 **Authentication System**
- **Login/Register** endpoints
- **Profile management**
- **Token refresh**
- **Password management**
- **Email verification**

## 📝 Usage Examples

### **Basic API Call**
```tsx
import { api } from '../lib/api'

// GET request
const users = await api.get<User[]>('/users')

// POST request
const newUser = await api.post<User>('/users', userData)

// PUT request
const updatedUser = await api.put<User>(`/users/${id}`, userData)

// DELETE request
await api.delete(`/users/${id}`)
```

### **Using TanStack Query**
```tsx
import { useQuery, useMutation } from '@tanstack/react-query'
import { authApi } from '../lib/api/auth'

// Query hook
function useUserProfile() {
  return useQuery({
    queryKey: ['auth', 'profile'],
    queryFn: authApi.getProfile,
  })
}

// Mutation hook
function useLogin() {
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      // Handle success
    },
  })
}
```

### **Custom Hook Example**
```tsx
import { useAuth } from '../hooks/api/useAuth'

function UserProfile() {
  const { 
    user, 
    isAuthenticated, 
    login, 
    logout, 
    isLoading 
  } = useAuth()

  if (isLoading) return <div>Loading...</div>
  if (!isAuthenticated) return <div>Please login</div>

  return (
    <div>
      <h1>Welcome, {user?.name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

## 🔧 Configuration

### **Environment Variables**
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3001/api
VITE_USE_MOCK_API=true

# App Configuration
VITE_APP_NAME=React Boilerplate
VITE_APP_VERSION=1.0.0
```

### **Mock API**
The mock API is automatically enabled in development mode. You can control it with:

```env
VITE_USE_MOCK_API=true  # Force enable mock API
VITE_USE_MOCK_API=false # Force disable mock API
```

### **Mock Users**
Default mock users for testing:
- **Admin**: username: `johndoe`, password: `password`
- **User**: username: `janesmith`, password: `password`

## 🎯 **API Endpoints**

### **Authentication**
- `POST /skillmisiionassam/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `GET /auth/profile` - Get user profile
- `PATCH /auth/profile` - Update user profile
- `POST /auth/change-password` - Change password
- `POST /auth/forgot-password` - Forgot password
- `POST /auth/reset-password` - Reset password
- `POST /auth/verify-email` - Verify email
- `POST /auth/resend-verification` - Resend verification

### **Request/Response Format**
```typescript
// Login Request
interface LoginRequest {
  username: string
  password: string
}

// Register Request
interface RegisterRequest {
  name: string
  username: string
  password: string
  confirmPassword?: string
}

// Auth Response
interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
}

// User Object
interface User {
  id: string
  name: string
  username: string
  email?: string
  avatar?: string
  role: 'user' | 'admin' | 'moderator'
  isActive: boolean
  createdAt: string
  updatedAt: string
  lastLogin?: string
}
```

## 🔒 **Security Features**

### **Token Management**
- **Automatic token storage** in localStorage
- **Request interceptor** adds Bearer token
- **Response interceptor** handles 401 errors
- **Token refresh** capability

### **Error Handling**
- **Consistent error format**
- **HTTP status code mapping**
- **Client/server error distinction**
- **Retry logic** for network errors

## 🚀 **Production Deployment**

### **1. Environment Setup**
```env
VITE_API_BASE_URL=https://your-api-domain.com/api
VITE_USE_MOCK_API=false
```

### **2. CORS Configuration**
Ensure your backend allows CORS for your frontend domain.

### **3. HTTPS**
Always use HTTPS in production for secure token transmission.

### **4. Token Security**
Consider implementing:
- **HttpOnly cookies** for token storage
- **CSRF protection**
- **Rate limiting**
- **Token expiration**

## 🧪 **Testing**

### **Mock API Testing**
```tsx
import { mockApi } from '../lib/api/mockServer'

test('should login user', async () => {
  const result = await mockApi.login({
    username: 'johndoe',
    password: 'password'
  })
  
  expect(result.user.username).toBe('johndoe')
  expect(result.token).toBeDefined()
})
```

### **Component Testing**
```tsx
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { UserProfile } from './UserProfile'

test('should show login button when not authenticated', () => {
  const queryClient = new QueryClient()
  
  render(
    <QueryClientProvider client={queryClient}>
      <UserProfile />
    </QueryClientProvider>
  )
  
  expect(screen.getByText('Login')).toBeInTheDocument()
})
```

## 📚 **Best Practices**

1. **Use custom hooks** for API calls
2. **Implement proper error boundaries**
3. **Handle loading states** consistently
4. **Cache data appropriately**
5. **Use optimistic updates** for better UX
6. **Implement retry logic** for failed requests
7. **Monitor API performance**
8. **Use TypeScript** for type safety

## 🔄 **Migration Guide**

### **From Manual API Calls**
```tsx
// Before: Manual API calls
const [user, setUser] = useState(null)
const [loading, setLoading] = useState(true)

useEffect(() => {
  fetch('/api/user')
    .then(res => res.json())
    .then(data => {
      setUser(data)
      setLoading(false)
    })
}, [])

// After: TanStack Query
const { data: user, isLoading } = useQuery({
  queryKey: ['user'],
  queryFn: () => api.get('/user')
})
```

## 🐛 **Troubleshooting**

### **Common Issues**

1. **CORS Errors**: Check backend CORS configuration
2. **Token Issues**: Verify token storage and transmission
3. **Network Errors**: Check API base URL and network connectivity
4. **Type Errors**: Ensure TypeScript types are properly defined

### **Debug Mode**
Enable debug mode in development:
```tsx
// In queryClient.ts
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // Disable retry in development
    },
  },
})
```

## 📖 **Resources**

- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Axios Documentation](https://axios-http.com/docs/intro)
- [React Query DevTools](https://tanstack.com/query/latest/docs/react/devtools)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
