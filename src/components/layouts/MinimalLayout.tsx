import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";

const MinimalLayout = () => {
    return (
        <div className="h-screen overflow-y-auto">
            <Outlet />
            <Toaster position="top-right" />
        </div>
    );
};

export default MinimalLayout;
