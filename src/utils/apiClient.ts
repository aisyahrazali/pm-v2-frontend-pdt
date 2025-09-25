/**
 * API Client for Cloud City
 * 
 * This file handles all low-level HTTP communication with the backend.
 * It sets up axios with proper configuration and interceptors.
 */

import type { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import axios from 'axios';

/**
 * Determines the base URL for API requests based on environment
 * 
 * In development: Uses a proxy through '/api'
 * In production: Either uses a proxy or direct URL based on configuration
 */
const getBaseURL = () => {
  // In development, always use the proxy
  if (import.meta.env.DEV) {
    return '/api';
  }
  
  // In production, check environment variable for proxy configuration
  const useProxy = import.meta.env.VITE_USE_API_PROXY === 'true';
  if (useProxy) {
    return '/api';
  }
  
  // Use direct API URL - use base URL without /auth to keep endpoints consistent
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://apiv2.timetecbuilding.com';
  return baseUrl;
};

const API_CONFIG = {
  baseURL: getBaseURL(),
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, X-Requested-With',
  },
  // CORS configuration
  withCredentials: false,
};

// Global auth state holders for the API client
let getMainToken: (() => string | null) | null = null;
let getAdminToken: (() => string | null) | null = null;
let clearAuthState: (() => void) | null = null;

// Function to set auth getters from context
export const setAuthHandlers = (
  mainTokenGetter: () => string | null,
  adminTokenGetter: () => string | null,
  authClearer: () => void
) => {
  getMainToken = mainTokenGetter;
  getAdminToken = adminTokenGetter;
  clearAuthState = authClearer;
};

// Create axios instance
const apiClient: AxiosInstance = axios.create(API_CONFIG);

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {

    // Try to get token from in-memory auth context
    let token: string | null = null;
    
    // Check if this is an admin route
    const isAdminRoute = config.url?.includes('/_admin_') || window.location.pathname.includes('/_admin_');
    
    if (isAdminRoute && getAdminToken) {
      token = getAdminToken();
    } else if (getMainToken) {
      token = getMainToken();
    }
    
    // Fallback to session storage if auth context is not available (during app initialization)
    if (!token) {
      token = sessionStorage.getItem('access_token') || localStorage.getItem('access_token');
    }
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request in development
    if (import.meta.env.DEV) {
      console.log('🚀 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        baseURL: config.baseURL,
        data: config.data,
        headers: config.headers,
      });
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Stores authentication tokens in session storage
 * 
 * @param tokenData - The token data received from the server
 * @param isAdmin - Whether this is an admin login
 */
export const storeTokens = (tokenData: {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
}, isAdmin: boolean = false) => {
  if (!tokenData?.access_token) return;
  
  // Store tokens in session storage
  sessionStorage.setItem('access_token', tokenData.access_token);
  sessionStorage.setItem('refresh_token', tokenData.refresh_token);
  sessionStorage.setItem('token_type', tokenData.token_type);
  sessionStorage.setItem('token_expires_in', tokenData.expires_in.toString());
  sessionStorage.setItem('token_timestamp', Date.now().toString());
  
  // Store auth state
  sessionStorage.setItem('isAuthenticated', 'true');
  if (isAdmin) {
    sessionStorage.setItem('isAdminAuthenticated', 'true');
  }
};



// Response interceptor for handling common responses
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log response in development
    if (import.meta.env.DEV) {
      console.log('✅ API Response:', response.data.data);
    }
    
    // The login and redirection logic has been moved to the LoginService
    // API client just passes the response along
    
    return response;
  },
  (error: AxiosError) => {
    // Log error in development
    if (import.meta.env.DEV) {
      console.error('❌ API Error:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        url: error.config?.url,
        message: error.message,
        data: error.response?.data,
      });
    }

    // Handle 401 Unauthorized errors
    if (error.response?.status === 401) {
      // Token expired or invalid - clear auth state
      if (clearAuthState) {
        clearAuthState();
      }
      
      // Authentication error handling is delegated to LoginService
      // API client just reports the error
      console.warn('Authentication error detected. Token may be invalid or expired.');
    }

    // Handle 405 Method Not Allowed - usually nginx configuration issue
    if (error.response?.status === 405) {
      console.error('405 Method Not Allowed - Check nginx proxy configuration');
      // This usually means the proxy is not set up correctly
    }

    // Handle CORS errors
    if (error.message?.includes('CORS') || error.message?.includes('Network Error')) {
      console.error('CORS or Network Error - Check API server CORS configuration');
    }

    return Promise.reject(error);
  }
);

// Generic API response interface
export interface ApiResponse<T = any> {
  status: boolean;
  message: string;
  data?: T;
}

// Error response interface
export interface ApiError {
  status: false;
  message: string;
  errors?: Record<string, string[]>;
}

// API client with helper methods
export const api = {
  // GET request
  async get<T>(url: string, config = {}): Promise<T> {
    // Log the full URL in production to help debug API endpoint issues
    if (!import.meta.env.DEV) {
      console.log(`API GET Request to: ${getBaseURL()}${url}`);
    }
    const response = await apiClient.get<T>(url, config);
    return response.data;
  },

  // POST request
  async post<T>(url: string, data?: any, config = {}): Promise<T> {
    // Log the full URL in production to help debug API endpoint issues
    if (!import.meta.env.DEV) {
      console.log(`API POST Request to: ${getBaseURL()}${url}`, data ? 'with payload' : '');
    }
    const response = await apiClient.post<T>(url, data, config);
    return response.data;
  },

  // PUT request
  async put<T>(url: string, data?: any, config = {}): Promise<T> {
    const response = await apiClient.put<T>(url, data, config);
    return response.data;
  },

  // DELETE request
  async delete<T>(url: string, config = {}): Promise<T> {
    const response = await apiClient.delete<T>(url, config);
    return response.data;
  },

  // PATCH request
  async patch<T>(url: string, data?: any, config = {}): Promise<T> {
    const response = await apiClient.patch<T>(url, data, config);
    return response.data;
  },
};

// Helper function to handle API errors
export const handleApiError = (error: any): ApiError => {
  if (axios.isAxiosError(error)) {
    // Server responded with error status
    if (error.response?.data) {
      return {
        status: false,
        message: error.response.data.message || 'An error occurred',
        errors: error.response.data.errors || undefined,
      };
    }
    
    // Network error or timeout
    if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
      return {
        status: false,
        message: 'Network error: Please check your internet connection and try again.',
      };
    }
    
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      return {
        status: false,
        message: 'Request timeout: The server is taking too long to respond.',
      };
    }
  }
  
  // Generic error
  return {
    status: false,
    message: error?.message || 'An unexpected error occurred',
  };
};

// Export the API client as the default export
export default apiClient;
