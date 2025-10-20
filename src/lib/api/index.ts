// Main API exports
export { apiClient, api } from './client'
export { authApi } from './auth'
export { API_ENDPOINTS, AUTH, USERS } from './endpoints'
export * from './types'

// Query keys for consistent caching
export const queryKeys = {
  // Auth queries
  auth: {
    profile: ['auth', 'profile'] as const,
    user: (id: string) => ['auth', 'user', id] as const,
  },
  
  // User queries
  users: {
    all: ['users'] as const,
    list: (page: number, limit: number) => ['users', 'list', page, limit] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
  },
  
  // Generic query keys
  createQueryKey: (entity: string, ...params: any[]) => [entity, ...params] as const,
} as const
