import { useMutation } from "@tanstack/react-query";
import api from "../../lib/axios";
import { type Error } from "../api";

export type UpdateUserRequest = {
    id: number;
    name: string;
};

export type UpdateUserResponse = {
    user: {
        id: number;
        name: string;
        email: string;
    };
};

export const useUpdateUser = () => {
    return useMutation<UpdateUserResponse, Error, UpdateUserRequest>({
        mutationFn: async ({ id, name }) => {
            const response = await api.patch<UpdateUserResponse>(`/user/${id}`, {
                name,
            });
            return response.data;
        },
    });
};
