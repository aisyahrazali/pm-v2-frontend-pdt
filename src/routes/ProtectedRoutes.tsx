import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = () => {
    // Check if user is authenticated by looking at sessionStorage
    const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true';

    return (
        <div>
            {isAuthenticated ? <Outlet /> : <Navigate to="/login" />}
        </div>
    )
}

export default ProtectedRoutes