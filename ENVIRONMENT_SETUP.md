# 🌍 Environment Configuration Guide

## 📁 **Environment Files Created**

I've created the following environment files for your React boilerplate:

### **1. `env.example` - Template File**
- **Purpose**: Template for other developers
- **Contains**: All available environment variables with default values
- **Usage**: Copy to `.env` and customize for your needs

### **2. `env.local` - Local Development**
- **Purpose**: Your local development configuration
- **Contains**: Development-optimized settings
- **Usage**: Rename to `.env` for local development

## 🔧 **How to Set Up Environment Files**

### **Step 1: Rename Files**
```bash
# Rename the template file to .env.example
mv env.example .env.example

# Rename the local file to .env
mv env.local .env
```

### **Step 2: Customize for Your Needs**
Edit the `.env` file with your specific configuration:

```env
# API Configuration
VITE_API_BASE_URL=https://skillmisiionassam.com/api
VITE_USE_MOCK_API=false  # Set to false for production

# App Configuration
VITE_APP_NAME=Your App Name
VITE_APP_VERSION=1.0.0
```

## 📋 **Environment Variables Explained**

### **🔗 API Configuration**
| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_API_BASE_URL` | Base URL for API calls | `https://skillmisiionassam.com/api` | `https://api.yourapp.com` |
| `VITE_USE_MOCK_API` | Use mock API for development | `true` | `false` for production |

### **📱 App Configuration**
| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_APP_NAME` | Application name | `React Boilerplate` | `My Awesome App` |
| `VITE_APP_VERSION` | Application version | `1.0.0` | `2.1.0` |
| `VITE_APP_DESCRIPTION` | App description | `A production-ready...` | `My app description` |

### **🛠️ Development Configuration**
| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_DEV_MODE` | Enable development mode | `true` | `false` for production |
| `VITE_DEBUG_MODE` | Enable debug logging | `true` | `false` for production |

### **🎛️ Feature Flags**
| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_ENABLE_DEVTOOLS` | Enable React Query DevTools | `true` | `false` for production |
| `VITE_ENABLE_MOCK_API` | Enable mock API | `true` | `false` for production |
| `VITE_ENABLE_ANALYTICS` | Enable analytics | `false` | `true` for production |

### **🔐 Authentication**
| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_AUTH_TOKEN_KEY` | localStorage key for auth token | `auth_token` | `myapp_token` |
| `VITE_AUTH_REFRESH_KEY` | localStorage key for refresh token | `auth_refresh_token` | `myapp_refresh` |

### **🎨 Theme Configuration**
| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_DEFAULT_THEME` | Default theme | `system` | `light`, `dark`, `system` |
| `VITE_ENABLE_THEME_PERSISTENCE` | Save theme preference | `true` | `false` |

### **⏱️ API Configuration**
| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_API_TIMEOUT` | API request timeout (ms) | `10000` | `5000` |
| `VITE_API_RETRY_ATTEMPTS` | Number of retry attempts | `3` | `5` |

### **🔒 Security**
| Variable | Description | Default | Example |
|----------|-------------|---------|---------|
| `VITE_ENABLE_CSRF_PROTECTION` | Enable CSRF protection | `false` | `true` |
| `VITE_ENABLE_XSS_PROTECTION` | Enable XSS protection | `true` | `false` |

## 🚀 **Usage in Your Code**

### **Accessing Environment Variables**
```typescript
// In your React components
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL
const isDevMode = import.meta.env.VITE_DEV_MODE
const appName = import.meta.env.VITE_APP_NAME

// In your API client
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api'
```

### **Type Safety with Environment Variables**
```typescript
// Create a types file for environment variables
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_NAME: string
  readonly VITE_DEV_MODE: string
  // ... other variables
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

## 🔄 **Environment-Specific Configurations**

### **Development (.env)**
```env
VITE_DEV_MODE=true
VITE_DEBUG_MODE=true
VITE_USE_MOCK_API=true
VITE_ENABLE_DEVTOOLS=true
VITE_LOG_LEVEL=debug
```

### **Production (.env.production)**
```env
VITE_DEV_MODE=false
VITE_DEBUG_MODE=false
VITE_USE_MOCK_API=false
VITE_ENABLE_DEVTOOLS=false
VITE_LOG_LEVEL=error
VITE_ENABLE_ANALYTICS=true
```

### **Testing (.env.test)**
```env
VITE_DEV_MODE=true
VITE_USE_MOCK_API=true
VITE_ENABLE_DEVTOOLS=false
VITE_LOG_LEVEL=silent
```

## 📝 **Best Practices**

### **1. Security**
- ✅ **Never commit `.env` files** to version control
- ✅ **Use `.env.example`** as a template
- ✅ **Add `.env` to `.gitignore`**
- ✅ **Use different values** for different environments

### **2. Organization**
- ✅ **Group related variables** together
- ✅ **Use descriptive names** for variables
- ✅ **Add comments** explaining each variable
- ✅ **Keep sensitive data** in environment variables

### **3. Development**
- ✅ **Use mock APIs** in development
- ✅ **Enable debug logging** in development
- ✅ **Use production-like** settings for staging

## 🎯 **Quick Setup Commands**

```bash
# Copy template to create your .env file
cp env.example .env

# Edit the .env file with your configuration
nano .env

# Start development server
npm run dev
```

## 🔍 **Verifying Configuration**

Add this to your main component to verify environment variables:

```typescript
// In your App.tsx or main component
console.log('Environment Configuration:', {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
  appName: import.meta.env.VITE_APP_NAME,
  devMode: import.meta.env.VITE_DEV_MODE,
  mockApi: import.meta.env.VITE_USE_MOCK_API,
})
```

## 🎉 **Ready to Use!**

Your environment configuration is now set up with:

- ✅ **API endpoint** configured for `skillmisiionassam.com`
- ✅ **Development settings** optimized for local development
- ✅ **Production settings** ready for deployment
- ✅ **Feature flags** for easy configuration
- ✅ **Security settings** properly configured
- ✅ **Type safety** with TypeScript

Just rename the files and customize as needed! 🚀
