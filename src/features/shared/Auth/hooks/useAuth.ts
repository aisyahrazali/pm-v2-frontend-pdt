import { useContext } from 'react';
import type { Token, User } from '../contexts/AuthContext';
import AuthContext from '../contexts/AuthContext';

export interface UseAuthMainReturn {
  // State
  isAuthenticated: boolean;
  user: User | null;
  token: Token | null;
  
  // Actions
  login: (user: User, token: Token) => void;
  logout: () => void;
  updateToken: (token: Token) => void;
  
  // Getters
  getAccessToken: () => string | null;
  getCurrentUser: () => User | null;
}

export interface UseAuthAdminReturn {
  // State
  isAdminAuthenticated: boolean;
  adminUser: User | null;
  adminToken: Token | null;
  
  // Actions
  adminLogin: (user: User, token: Token) => void;
  adminLogout: () => void;
  updateAdminToken: (token: Token) => void;
  
  // Getters
  getAdminAccessToken: () => string | null;
  getCurrentAdminUser: () => User | null;
}

/**
 * Base useAuth hook
 */
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

/**
 * Hook for main user authentication
 */
export function useAuthMain(): UseAuthMainReturn {
  const auth = useAuth();
  
  return {
    isAuthenticated: auth.isAuthenticated,
    user: auth.user,
    token: auth.token,
    login: auth.login,
    logout: auth.logout,
    updateToken: auth.updateToken,
    getAccessToken: auth.getAccessToken,
    getCurrentUser: auth.getCurrentUser,
  };
}

/**
 * Hook for admin authentication
 */
export function useAuthAdmin(): UseAuthAdminReturn {
  const auth = useAuth();
  
  return {
    isAdminAuthenticated: auth.isAdminAuthenticated,
    adminUser: auth.adminUser,
    adminToken: auth.adminToken,
    adminLogin: auth.adminLogin,
    adminLogout: auth.adminLogout,
    updateAdminToken: auth.updateAdminToken,
    getAdminAccessToken: auth.getAdminAccessToken,
    getCurrentAdminUser: auth.getCurrentAdminUser,
  };
}

export default useAuth;
