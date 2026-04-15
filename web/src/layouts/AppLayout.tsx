import { Outlet } from "react-router-dom";
import BottomNav from "../components/elements/BottomNav";

function AppLayout() {
    return (
        <>
            <Outlet />
            <BottomNav />
        </>
    );
}

export default AppLayout;
