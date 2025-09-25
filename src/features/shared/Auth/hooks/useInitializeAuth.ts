import { useEffect } from 'react';
import { setAuthHandlers } from '../../../../utils/apiClient';
import { setAdminAuthContext } from '../services/AdminLoginService';
import { setMainAuthContext } from '../services/LoginService';
import { useAuth } from './useAuth';

/**
 * Hook to initialize auth context handlers for API client and login services
 * This should be called once at the app root level
 */
export function useInitializeAuth() {
  const auth = useAuth();

  useEffect(() => {
    // Set up auth handlers for the API client
    setAuthHandlers(
      auth.getAccessToken,           // Main token getter
      auth.getAdminAccessToken,      // Admin token getter
      auth.clearAll                  // Clear all auth state
    );

    // Set up auth context for main login service
    setMainAuthContext({
      login: auth.login,
      logout: auth.logout,
      updateToken: auth.updateToken,
      getAccessToken: auth.getAccessToken,
      getCurrentUser: auth.getCurrentUser,
      isAuthenticated: auth.isAuthenticated,
    });

    // Set up auth context for admin login service
    setAdminAuthContext({
      adminLogin: auth.adminLogin,
      adminLogout: auth.adminLogout,
      updateAdminToken: auth.updateAdminToken,
      getAdminAccessToken: auth.getAdminAccessToken,
      getCurrentAdminUser: auth.getCurrentAdminUser,
      isAdminAuthenticated: auth.isAdminAuthenticated,
    });
  }, [auth]);
}

export default useInitializeAuth;
