import { api, handleApiError, type ApiResponse } from '../../../../utils/apiClient';

export interface LoginRequest {
    login: string;
    password: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    mobile: string;
    created_at: string;
    modified_at: string;
}

export interface Token {
    access_token: string;
    token_type: string;
    expires_in: number;
    refresh_token: string;
}

export interface LoginResponse extends ApiResponse<{
    user: User;
    token: Token;
}> {}

// Auth context will be injected when the service is used
let authContext: {
    adminLogin: (user: User, token: Token) => void;
    adminLogout: () => void;
    updateAdminToken: (token: Token) => void;
    getAdminAccessToken: () => string | null;
    getCurrentAdminUser: () => User | null;
    isAdminAuthenticated: boolean;
} | null = null;

export const setAdminAuthContext = (context: typeof authContext) => {
    authContext = context;
};

export const LoginService = {
    async loginUser(credentials: LoginRequest): Promise<LoginResponse> {
        try {
            // Make API call using axios
            const response: LoginResponse = await api.post('/auth/login', credentials);

            // Store token in memory using auth context
            if (response.status && response.data?.token && authContext) {
                authContext.adminLogin(response.data.user, response.data.token);
            } else if (response.status && response.data?.token) {
                // Fallback to localStorage if context is not available
                localStorage.setItem('access_token', response.data.token.access_token);
                localStorage.setItem('refresh_token', response.data.token.refresh_token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                localStorage.setItem('isAdminAuthenticated', 'true');
            }

            return response;
        } catch (error) {
            console.error("Error during admin login:", error);
            return handleApiError(error);
        }
    },

    // Helper method to check if admin is logged in
    isAuthenticated(): boolean {
        if (authContext) {
            return authContext.isAdminAuthenticated;
        }
        // Fallback to localStorage
        const token = localStorage.getItem('access_token');
        const isAdminAuth = localStorage.getItem('isAdminAuthenticated');
        return !!(token && isAdminAuth === 'true');
    },

    // Helper method to get current user
    getCurrentUser(): User | null {
        if (authContext) {
            return authContext.getCurrentAdminUser();
        }
        // Fallback to localStorage
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    // Helper method to get access token
    getAccessToken(): string | null {
        if (authContext) {
            return authContext.getAdminAccessToken();
        }
        // Fallback to localStorage
        return localStorage.getItem('access_token');
    },

    // Helper method to get refresh token
    getRefreshToken(): string | null {
        // Note: Refresh token is not exposed in context for security
        // It's only used internally in the refresh method
        return localStorage.getItem('refresh_token');
    },

    // Helper method to logout
    logout(): void {
        if (authContext) {
            authContext.adminLogout();
        }
        // Also clear localStorage as fallback/backup
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        localStorage.removeItem('isAdminAuthenticated');
    },

    // Method to refresh access token
    async refreshToken(): Promise<LoginResponse> {
        try {
            const refreshToken = this.getRefreshToken();
            if (!refreshToken) {
                throw new Error('No refresh token available');
            }

            const response: LoginResponse = await api.post('/refresh', {
                refresh_token: refreshToken
            });

            // Update stored tokens in memory
            if (response.status && response.data?.token) {
                if (authContext) {
                    authContext.updateAdminToken(response.data.token);
                } else {
                    // Fallback to localStorage
                    localStorage.setItem('access_token', response.data.token.access_token);
                    localStorage.setItem('refresh_token', response.data.token.refresh_token);
                }
                
                if (response.data.user) {
                    localStorage.setItem('user', JSON.stringify(response.data.user));
                }
            }

            return response;
        } catch (error) {
            console.error("Error refreshing admin token:", error);
            this.logout(); // Clear invalid tokens
            return handleApiError(error);
        }
    }
};

export default LoginService;