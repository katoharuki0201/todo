import { create } from "zustand";

interface AuthState {
    isLoggedIn: boolean;
    setLogin: (token: string) => void;
    setLogout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    isLoggedIn: !!localStorage.getItem("token"),

    setLogin: (token: string) => {
        localStorage.setItem("token", token);
        set({ isLoggedIn: true });
    },

    setLogout: () => {
        localStorage.removeItem("token");
        set({ isLoggedIn: false });
    },
}));
