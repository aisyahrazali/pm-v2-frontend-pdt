/**
 * Login Service
 * 
 * This service handles all authentication-related functionality:
 * - User login
 * - Token storage and retrieval
 * - Session management
 * - Profile detection and routing
 */

import { api, handleApiError } from '../../../../utils/apiClient';

/**
 * Login request data structure
 */
export interface LoginRequest {
    login: string;        // Email or phone number
    password: string;     // User password
    recaptcha_token?: string;  // Optional reCAPTCHA token
}

/**
 * User profile data structure
 */
export interface User {
    id: number;
    name: string;
    email: string;
    mobile: string;
    created_at: string;
    modified_at: string;
}

/**
 * Authentication token data structure
 */
export interface Token {
    access_token: string;    // JWT access token
    token_type: string;      // Usually "Bearer"
    expires_in: number;      // Token expiration time in seconds
    refresh_token: string;   // Token used to get a new access token
}

/**
 * Response structure for login requests
 */
export interface LoginResponse {
    status: boolean;
    message: string;
    data?: {
        user: User;
        token: Token;
        total_profiles?: number;  // Number of profiles associated with the user
    };
}

/**
 * Auth context interface - defines what the authentication context should provide
 */
export interface AuthContext {
    login: (user: User, token: Token) => void;
    logout: () => void;
    updateToken: (token: Token) => void;
    getAccessToken: () => string | null;
    getCurrentUser: () => User | null;
    isAuthenticated: boolean;
}

// Store for React Router's navigate function
let navigateFunc: ((path: string) => void) | null = null;

// Auth context will be injected when the service is used
let authContext: AuthContext | null = null;

/**
 * Registers the React Router navigate function with the login service
 * This allows us to use SPA navigation after login/logout operations
 * 
 * @param navigate - The React Router navigate function
 */
export const registerNavigate = (navigate: (path: string) => void): void => {
    navigateFunc = navigate;
    console.log('Navigation function registered with Login Service');
};

/**
 * Sets the authentication context for the login service to use
 */
export const setMainAuthContext = (context: AuthContext) => {
    authContext = context;
};

export const LoginService = {
    /**
     * Stores authentication tokens in storage
     * 
     * @param tokenData - The token data received from the server
     * @param isAdmin - Whether this is an admin login
    */
    storeTokens(tokenData: Token, isAdmin: boolean = false): void {

        if (!tokenData?.access_token) {
            console.error('Invalid token data: access_token is required');
            return;
        }

        try {
            // Store tokens in session storage
            sessionStorage.setItem('access_token', tokenData.access_token);
            sessionStorage.setItem('refresh_token', tokenData.refresh_token || '');
            sessionStorage.setItem('token_type', tokenData.token_type || 'Bearer');
            sessionStorage.setItem('token_expires_in', tokenData.expires_in?.toString() || '0');
            sessionStorage.setItem('token_timestamp', Date.now().toString());

            // Store auth state
            sessionStorage.setItem('isAuthenticated', 'true');
            if (isAdmin) {
                sessionStorage.setItem('isAdminAuthenticated', 'true');
            }
        } catch (error) {
            console.error('Failed to store tokens in sessionStorage:', error);
        }
    },
    /**
     * Logs in a user with the provided credentials
     * 
     * @param credentials - The login credentials (email/phone and password)
     * @returns LoginResponse with user data and authentication token
     */
    async loginUser(credentials: LoginRequest): Promise<LoginResponse> {
        try {
            // Remove reCAPTCHA token from the request if it's not needed
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { recaptcha_token, ...loginData } = credentials;

            // Make API call using axios
            const response: LoginResponse = await api.post('/auth/login', loginData);

            // Handle successful login
            if (response.status && response.data?.token) {
                // Store token in memory using auth context if available
                if (authContext) {
                    authContext.login(response.data.user, response.data.token);
                }
                // Also store in session storage for persistence
                const isAdmin = window.location.pathname.includes('/_admin_');
                this.storeTokens(response.data.token, isAdmin);

                // Store user data
                sessionStorage.setItem('user', JSON.stringify(response.data.user));

                // Handle navigation based on profile count
                this.handleLoginNavigation(response);
            }

            return response;
        } catch (error) {
            console.error("Error during login:", error);
            return handleApiError(error);
        }
    },

    /**
     * Handles navigation after successful login based on user profile count
     * 
     * @param response - The login response from the server
     */
    handleLoginNavigation(response: LoginResponse): void {
        if (!response.status || !response.data) return;

        const totalProfiles = response.data.total_profiles;
        const isAdmin = window.location.pathname.includes('/_admin_');

        console.log('🔍 Login Response Debug:', {
            totalProfiles,
            responseData: response.data,
            isAdmin
        });

        // Use timeout to ensure all data is properly stored before navigation
        setTimeout(() => {
            // Use SPA navigation if available
            if (navigateFunc) {
                if (isAdmin) {
                    console.log('→ Redirecting to admin dashboard');
                    navigateFunc('/_admin_/dashboard');
                } else if (totalProfiles && totalProfiles > 1) {
                    console.log('→ Redirecting to switch account - Multiple profiles detected:', totalProfiles);
                    navigateFunc('/set-profile?source=login');
                } else {
                    console.log('→ Redirecting to dashboard');
                    navigateFunc('/dashboard');
                }
            } else {
                // Fall back to regular navigation
                if (isAdmin) {
                    window.location.href = '/_admin_/dashboard';
                } else if (totalProfiles && totalProfiles > 1) {
                    window.location.href = '/set-profile?source=login';
                } else {
                    window.location.href = '/dashboard';
                }
            }
        }, 100);
    },

    /**
     * Checks if the user is currently logged in
     * 
     * @returns True if user is authenticated, false otherwise
     */
    isAuthenticated(): boolean {
        // Try to get from auth context first
        if (authContext) {
            return authContext.isAuthenticated;
        }

        // Try session storage next
        const sessionToken = sessionStorage.getItem('access_token');
        const sessionIsAuth = sessionStorage.getItem('isAuthenticated');
        if (sessionToken && sessionIsAuth === 'true') {
            return true;
        }

        // Fall back to local storage
        const localToken = localStorage.getItem('access_token');
        const localIsAuth = localStorage.getItem('isAuthenticated');
        return !!(localToken && localIsAuth === 'true');
    },

    /**
     * Gets the current user data
     * 
     * @returns User object or null if not logged in
     */
    getCurrentUser(): User | null {
        // Try to get from auth context first
        if (authContext) {
            return authContext.getCurrentUser();
        }

        // Try session storage next
        try {
            const userStr = sessionStorage.getItem('user');
            if (userStr) {
                return JSON.parse(userStr);
            }
        } catch (error) {
            console.error('Error parsing user data from sessionStorage:', error);
            sessionStorage.removeItem('user'); // Remove corrupted data
        }

        // Fall back to local storage
        try {
            const localUserStr = localStorage.getItem('user');
            if (localUserStr) {
                return JSON.parse(localUserStr);
            }
        } catch (error) {
            console.error('Error parsing user data from localStorage:', error);
            localStorage.removeItem('user'); // Remove corrupted data
        }

        return null;
    },

    /**
     * Gets the current access token
     * 
     * @returns Access token or null if not logged in
     */
    getAccessToken(): string | null {
        // Try to get from auth context first
        if (authContext) {
            return authContext.getAccessToken();
        }

        // Try session storage next
        const token = sessionStorage.getItem('access_token');
        if (token) {
            return token;
        }

        // Fall back to local storage
        return localStorage.getItem('access_token');
    },

    /**
     * Gets the current refresh token
     * 
     * @returns Refresh token or null if not logged in
     */
    getRefreshToken(): string | null {
        // Try session storage first
        const token = sessionStorage.getItem('refresh_token');
        if (token) {
            return token;
        }

        // Fall back to local storage
        return localStorage.getItem('refresh_token');
    },

    /**
     * Logs the user out and clears all authentication data
     * 
     * @param redirectToLogin - Whether to redirect to the login page after logout
     */
    logout(redirectToLogin: boolean = true): void {
        // Use auth context if available
        if (authContext) {
            authContext.logout();
        }

        // Clear session storage
        sessionStorage.removeItem('access_token');
        sessionStorage.removeItem('refresh_token');
        sessionStorage.removeItem('token_type');
        sessionStorage.removeItem('token_expires_in');
        sessionStorage.removeItem('token_timestamp');
        sessionStorage.removeItem('isAuthenticated');
        sessionStorage.removeItem('isAdminAuthenticated');
        sessionStorage.removeItem('user');

        // Clear local storage for backward compatibility
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('isAdminAuthenticated');

        // Redirect to login page if requested
        if (redirectToLogin) {
            // Check if we're in admin portal
            const isAdmin = window.location.pathname.includes('/_admin_');

            // Use SPA navigation if available
            if (navigateFunc) {
                if (isAdmin) {
                    navigateFunc('/_admin_/login');
                } else {
                    navigateFunc('/login');
                }
            } else {
                // Fall back to regular navigation
                if (isAdmin) {
                    window.location.href = '/_admin_/login';
                } else {
                    window.location.href = '/login';
                }
            }
        }
    },

    /**
     * Refreshes the access token using the refresh token
     * 
     * @returns LoginResponse with new token data
     */
    async refreshToken(): Promise<LoginResponse> {
        try {
            const refreshToken = this.getRefreshToken();
            if (!refreshToken) {
                throw new Error('No refresh token available');
            }

            const response: LoginResponse = await api.post('/auth/refresh', {
                refresh_token: refreshToken
            });

            // Update stored tokens
            if (response.status && response.data?.token) {
                // Store tokens using auth context if available
                if (authContext) {
                    authContext.updateToken(response.data.token);
                }

                // Also store in session storage
                const isAdmin = window.location.pathname.includes('/_admin_');
                this.storeTokens(response.data.token, isAdmin);

                // Update user data if available
                if (response.data.user) {
                    sessionStorage.setItem('user', JSON.stringify(response.data.user));
                }
            }

            return response;
        } catch (error) {
            console.error("Error refreshing token:", error);

            // Clear invalid tokens but don't redirect (false parameter)
            this.logout(false);

            return handleApiError(error);
        }
    }
};

export default LoginService;