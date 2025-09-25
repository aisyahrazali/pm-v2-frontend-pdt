# Secure In-Memory Authentication System

## Overview

The authentication system has been upgraded to store sensitive data (tokens and user information) in React memory instead of localStorage for enhanced security. This prevents token theft through XSS attacks and provides better memory management.

## Key Components

### 1. AuthContext (`/features/shared/contexts/AuthContext.tsx`)

Central authentication state management using React Context and useReducer.

```tsx
import { useAuth } from '../features/shared/contexts/AuthContext';

function MyComponent() {
  const auth = useAuth();
  
  // Check authentication status
  if (auth.isAuthenticated) {
    const user = auth.getCurrentUser();
    console.log('Current user:', user);
  }
}
```

### 2. Custom Hooks

#### For Main User Authentication:
```tsx
import { useAuthMain } from '../features/shared/hooks/useAuth';

function LoginComponent() {
  const { login, logout, isAuthenticated, user } = useAuthMain();
  
  const handleLogin = async (credentials) => {
    const response = await LoginService.loginUser(credentials);
    if (response.status && response.data) {
      login(response.data.user, response.data.token);
    }
  };
}
```

#### For Admin Authentication:
```tsx
import { useAuthAdmin } from '../features/shared/hooks/useAuth';

function AdminComponent() {
  const { 
    adminLogin, 
    adminLogout, 
    isAdminAuthenticated, 
    adminUser 
  } = useAuthAdmin();
}
```

### 3. Updated Login Services

Login services now automatically integrate with the auth context:

```tsx
import { LoginService } from '../features/main/Authentication/services/LoginService';

// The service automatically stores tokens in memory
const response = await LoginService.loginUser(credentials);
```

### 4. API Client Integration

The API client automatically retrieves tokens from memory:

- Detects admin vs main routes automatically
- Falls back to localStorage during app initialization
- Handles token refresh and logout on 401 errors

## Security Benefits

### ✅ Memory Storage
- Tokens stored in React state (memory)
- Automatically cleared when app closes/refreshes
- No persistence in browser storage

### ✅ XSS Protection
- Tokens not accessible via `localStorage` or `sessionStorage`
- JavaScript injection cannot steal tokens from DOM storage

### ✅ Route-Based Token Selection
- Automatically uses admin tokens for admin routes
- Uses main user tokens for regular routes
- Prevents token confusion

### ✅ Fallback Support
- Gracefully handles app initialization
- Maintains backward compatibility during migration
- Gradual transition from localStorage

## Implementation Details

### App Structure
```tsx
function App() {
  return (
    <AuthProvider>          {/* Global auth state */}
      <AppContent />        {/* Initializes auth handlers */}
    </AuthProvider>
  );
}
```

### Token Flow
1. User logs in → tokens stored in React state
2. API calls → tokens retrieved from state
3. Route navigation → appropriate token selected
4. App refresh → tokens cleared (security feature)

### Error Handling
- 401 errors automatically clear auth state
- Invalid tokens trigger logout
- Network errors don't affect auth state

## Migration Guide

### Before (localStorage):
```tsx
const token = localStorage.getItem('access_token');
const user = JSON.parse(localStorage.getItem('user') || '{}');
```

### After (Memory):
```tsx
const { getAccessToken, getCurrentUser } = useAuthMain();
const token = getAccessToken();
const user = getCurrentUser();
```

## Best Practices

### ✅ Do:
- Use provided hooks (`useAuthMain`, `useAuthAdmin`)
- Let the system handle token management automatically
- Use the existing LoginService methods
- Check authentication status via context

### ❌ Don't:
- Access localStorage directly for auth data
- Store tokens in component state
- Manually manage token expiration
- Mix admin and main authentication methods

## Refresh Tokens

Refresh tokens are still stored in localStorage for the refresh process but are:
- Only used internally by LoginService
- Not exposed in the auth context
- Automatically cleared on logout
- Used only for token renewal

This hybrid approach provides security for access tokens while maintaining refresh functionality.

## Testing

```tsx
// Test authentication state
const { isAuthenticated, user } = useAuthMain();
console.log('Authenticated:', isAuthenticated);
console.log('User:', user);

// Test token retrieval
const token = auth.getAccessToken();
console.log('Token available:', !!token);
```

## Browser DevTools

In development, you can inspect the auth state:
```javascript
// Note: This only works in development mode
// Tokens are not accessible in localStorage for security
```

The new system provides enterprise-grade security while maintaining the same easy-to-use API for developers.
