import { useMutation } from "@tanstack/react-query";
import api from "../../lib/axios";

export type LoginRequest = {
    email: string;
    password: string;
};

export type LoginResponse = {
    user: {
        id: number;
        name: string;
        email: string;
    };
    token: string;
};

export const useLogin = () => {
    return useMutation<LoginResponse, Error, LoginRequest>({
        mutationFn: async (credentials) => {
            const response = await api.post<LoginResponse>(
                "/auth/login",
                credentials,
            );
            return response.data;
        },
    });
};
