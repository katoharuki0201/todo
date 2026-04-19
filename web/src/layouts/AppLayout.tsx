import { Navigate, Outlet } from "react-router-dom";
import BottomNav from "../components/elements/BottomNav";
import { useAuthStore } from "../stores/authStore";

function AppLayout() {
    const token = useAuthStore((state) => state.token);

    if (!token) {
        return <Navigate to="/" replace />;
    }

    return (
        <>
            <Outlet />
            <BottomNav />
        </>
    );
}

export default AppLayout;
