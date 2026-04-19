import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";

export type Task = {
    id: number;
    title: string;
    completed: boolean;
};

export type TasksResponse = {
    tasks: Task[];
};

export const useTasks = () => {
    return useQuery<TasksResponse>({
        queryKey: ["tasks"],
        queryFn: async () => {
            const response = await api.get<TasksResponse>("/tasks");
            return response.data;
        },
    });
};
