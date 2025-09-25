import { Navigate, Outlet } from "react-router-dom";
const AdminRoutes = () => {
    // const isAdminAuthenticated = localStorage.getItem('isAdminAuthenticated') === 'true';
    const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true';

    // console.log('Admin authentication status:', isAdminAuthenticated);
    return (
        <div>
            {/* {isAdminAuthenticated ? <Outlet /> : <Navigate to="/login" />} */}
            {isAuthenticated ? <Outlet /> : <Navigate to="/login" />}
            {/* {isAdminAuthenticated ? <Outlet /> : <Outlet />} */}

        </div>
    )
};
export default AdminRoutes;