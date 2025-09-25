import { createContext, useReducer, type ReactNode } from 'react';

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

interface AuthState {
    // Main user authentication
    isAuthenticated: boolean;
    user: User | null;
    token: Token | null;

    // Admin authentication
    isAdminAuthenticated: boolean;
    adminUser: User | null;
    adminToken: Token | null;
}

type AuthAction =
    | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: Token } }
    | { type: 'ADMIN_LOGIN_SUCCESS'; payload: { user: User; token: Token } }
    | { type: 'LOGOUT' }
    | { type: 'ADMIN_LOGOUT' }
    | { type: 'UPDATE_TOKEN'; payload: { token: Token } }
    | { type: 'UPDATE_ADMIN_TOKEN'; payload: { token: Token } }
    | { type: 'CLEAR_ALL' };

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null,
    isAdminAuthenticated: false,
    adminUser: null,
    adminToken: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
    switch (action.type) {
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                isAuthenticated: true,
                user: action.payload.user,
                token: action.payload.token,
            };

        case 'ADMIN_LOGIN_SUCCESS':
            return {
                ...state,
                isAdminAuthenticated: true,
                adminUser: action.payload.user,
                adminToken: action.payload.token,
            };

        case 'LOGOUT':
            return {
                ...state,
                isAuthenticated: false,
                user: null,
                token: null,
            };

        case 'ADMIN_LOGOUT':
            return {
                ...state,
                isAdminAuthenticated: false,
                adminUser: null,
                adminToken: null,
            };

        case 'UPDATE_TOKEN':
            return {
                ...state,
                token: action.payload.token,
            };

        case 'UPDATE_ADMIN_TOKEN':
            return {
                ...state,
                adminToken: action.payload.token,
            };

        case 'CLEAR_ALL':
            return initialState;

        default:
            return state;
    }
}

interface AuthContextType extends AuthState {
    // Main user actions
    login: (user: User, token: Token) => void;
    logout: () => void;
    updateToken: (token: Token) => void;
    getAccessToken: () => string | null;
    getCurrentUser: () => User | null;

    // Admin actions
    adminLogin: (user: User, token: Token) => void;
    adminLogout: () => void;
    updateAdminToken: (token: Token) => void;
    getAdminAccessToken: () => string | null;
    getCurrentAdminUser: () => User | null;

    // Utility actions
    clearAll: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Main user authentication methods
    const login = (user: User, token: Token) => {
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
    };

    const logout = () => {
        dispatch({ type: 'LOGOUT' });
    };

    const updateToken = (token: Token) => {
        dispatch({ type: 'UPDATE_TOKEN', payload: { token } });
    };

    const getAccessToken = (): string | null => {
        return state.token?.access_token || null;
    };

    const getCurrentUser = (): User | null => {
        return state.user;
    };

    // Admin authentication methods
    const adminLogin = (user: User, token: Token) => {
        dispatch({ type: 'ADMIN_LOGIN_SUCCESS', payload: { user, token } });
    };

    const adminLogout = () => {
        dispatch({ type: 'ADMIN_LOGOUT' });
    };

    const updateAdminToken = (token: Token) => {
        dispatch({ type: 'UPDATE_ADMIN_TOKEN', payload: { token } });
    };

    const getAdminAccessToken = (): string | null => {
        return state.adminToken?.access_token || null;
    };

    const getCurrentAdminUser = (): User | null => {
        return state.adminUser;
    };

    // Utility methods
    const clearAll = () => {
        dispatch({ type: 'CLEAR_ALL' });
    };

    const value: AuthContextType = {
        ...state,
        login,
        logout,
        updateToken,
        getAccessToken,
        getCurrentUser,
        adminLogin,
        adminLogout,
        updateAdminToken,
        getAdminAccessToken,
        getCurrentAdminUser,
        clearAll,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthContext;
