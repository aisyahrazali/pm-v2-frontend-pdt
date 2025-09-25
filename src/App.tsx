import { StrictMode } from 'react';
import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './features/shared/Auth/contexts/AuthContext';
import { useInitializeAuth } from './features/shared/Auth/hooks/useInitializeAuth';
import { router } from './routes/router';
import './styles/globals-building.css';
import './styles/globals.css';

// Component that initializes auth after AuthProvider is available
function AppContent() {
    useInitializeAuth();
    return <RouterProvider router={router} />;
}

function App() {
    return (
        <StrictMode>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </StrictMode>
    );
}

export default App;
