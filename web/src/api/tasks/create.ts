import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import { type Error } from "../api";

export type CreateTaskRequest = {
    title: string;
};

type CreateTaskResponse = {
    message: string;
};

export const useCreateTask = () => {
    const queryClient = useQueryClient();

    return useMutation<CreateTaskResponse, Error, CreateTaskRequest>({
        mutationFn: async ({ title }) => {
            const response = await api.post<CreateTaskResponse>("/tasks", {
                title,
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    });
};
