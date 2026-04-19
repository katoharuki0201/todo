import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import { type Error } from "../api";

export type UpdateTaskRequest = {
    id: number;
    title: string;
};

type UpdateTaskResponse = {
    message: string;
};

export const useUpdateTask = () => {
    const queryClient = useQueryClient();

    return useMutation<UpdateTaskResponse, Error, UpdateTaskRequest>({
        mutationFn: async ({ id, title }) => {
            const response = await api.patch<UpdateTaskResponse>(`/tasks/${id}`, {
                title,
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    });
};
