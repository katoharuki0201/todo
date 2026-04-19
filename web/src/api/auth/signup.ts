import { useMutation } from "@tanstack/react-query";
import api from "../../lib/axios";
import { type Error } from "../api";

export type SignupRequest = {
    email: string;
    password: string;
    name: string;
};

export type SignupResponse = {
    user: {
        id: number;
        name: string;
        email: string;
    };
    token: string;
};

export const useSignup = () => {
    return useMutation<SignupResponse, Error, SignupRequest>({
        mutationFn: async (credentials) => {
            const response = await api.post<SignupResponse>(
                "/auth/register",
                credentials,
            );
            return response.data;
        },
    });
};
