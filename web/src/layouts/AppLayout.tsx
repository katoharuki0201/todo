import { Navigate, Outlet } from "react-router-dom";
import BottomNav from "../components/elements/BottomNav";

function AppLayout() {
    const token = localStorage.getItem("token");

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
