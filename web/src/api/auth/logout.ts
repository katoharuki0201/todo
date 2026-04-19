import { useMutation } from "@tanstack/react-query";
import api from "../../lib/axios";
import { type Error } from "../api";

type LogoutResponse = {
    message: string;
};

export const useLogout = () => {
    return useMutation<LogoutResponse, Error>({
        mutationFn: async () => {
            const response = await api.post<LogoutResponse>("/auth/logout");
            return response.data;
        },
    });
};
