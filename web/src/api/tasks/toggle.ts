import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import { type Error } from "../api";

type ToggleTaskResponse = {
    message: string;
};

export const useToggleTask = () => {
    const queryClient = useQueryClient();

    return useMutation<ToggleTaskResponse, Error, number>({
        mutationFn: async (id) => {
            const response = await api.patch<ToggleTaskResponse>(
                `/tasks/${id}/toggle`,
            );
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    });
};
