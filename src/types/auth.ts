// ===========================================
// Authentication Type Definitions
// ===========================================

import { User } from './api'

// Auth state types
export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  token: string | null
  refreshToken: string | null
}

// Auth action types
export interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  refreshAuth: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  changePassword: (data: ChangePasswordData) => Promise<void>
  resetPassword: (data: ResetPasswordData) => Promise<void>
  clearError: () => void
}

// Login/Register types
export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterData {
  name: string
  email: string
  username: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
}

// Password change types
export interface ChangePasswordData {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface ResetPasswordData {
  token: string
  newPassword: string
  confirmPassword: string
}

// JWT token types
export interface JWTPayload {
  sub: string // user id
  email: string
  role: string
  iat: number
  exp: number
}

// Permission types
export interface Permission {
  resource: string
  action: string
  conditions?: Record<string, any>
}

export interface Role {
  id: string
  name: string
  permissions: Permission[]
  description?: string
}

// Auth context types
export interface AuthContextType extends AuthState, AuthActions {}

// Auth hook types
export interface UseAuthReturn extends AuthState, AuthActions {
  // Computed values
  isAdmin: boolean
  isModerator: boolean
  userName: string
  userEmail: string
  userAvatar: string
  
  // Helper functions
  hasPermission: (resource: string, action: string) => boolean
  hasRole: (role: string) => boolean
}

// Session types
export interface Session {
  id: string
  userId: string
  token: string
  refreshToken: string
  expiresAt: string
  createdAt: string
  lastActivity: string
  userAgent: string
  ipAddress: string
  isActive: boolean
}

// Two-factor authentication types
export interface TwoFactorSetup {
  secret: string
  qrCode: string
  backupCodes: string[]
}

export interface TwoFactorVerification {
  code: string
  backupCode?: string
}

// Social auth types
export interface SocialAuthProvider {
  name: string
  displayName: string
  icon: string
  color: string
  url: string
}

export interface SocialAuthResponse {
  user: User
  token: string
  provider: string
  isNewUser: boolean
}
