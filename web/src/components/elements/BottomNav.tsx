import { NavLink } from "react-router-dom";
import { House, Plus, User } from "lucide-react";

function BottomNav() {
    return (
        <nav className="fixed bottom-0 left-0 flex w-full items-center justify-center gap-10 bg-white pt-5 pb-8">
            <NavLink to="/home">
                {({ isActive }) => (
                    <House
                        size={28}
                        strokeWidth={2.4}
                        className={
                            isActive ? "text-primary" : "text-foreground"
                        }
                    />
                )}
            </NavLink>

            <NavLink
                to="tasks/new"
                className="bg-primary rounded-full p-3 text-white"
            >
                <Plus size={32} strokeWidth={2.4} />
            </NavLink>

            <NavLink to="/account">
                {({ isActive }) => (
                    <User
                        size={28}
                        strokeWidth={2.4}
                        className={
                            isActive ? "text-primary" : "text-foreground"
                        }
                    />
                )}
            </NavLink>
        </nav>
    );
}

export default BottomNav;
