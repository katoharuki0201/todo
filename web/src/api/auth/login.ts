import api from "../../lib/axios";

type LoginResponse = {
    user: {
        id: number;
        email: string;
        name: string;
    };
    token: string;
};

export const login = async (
    email: string,
    password: string,
): Promise<LoginResponse["user"]> => {
    try {
        const response = await api.post("/auth/login", { email, password });

        const { user, token } = response.data;

        localStorage.setItem("token", token);

        return user;
    } catch (error) {
        throw error;
    }
};
