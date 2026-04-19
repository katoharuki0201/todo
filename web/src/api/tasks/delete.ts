import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import { type Error } from "../api";

type DeleteTaskResponse = {
    message: string;
};

export const useDeleteTask = () => {
    const queryClient = useQueryClient();

    return useMutation<DeleteTaskResponse, Error, number>({
        mutationFn: async (id) => {
            const response = await api.delete<DeleteTaskResponse>(`/tasks/${id}`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    });
};
