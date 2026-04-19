import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";

export type MeResponse = {
    user: {
        id: number;
        name: string;
        email: string;
    };
};

export const useMe = () => {
    return useQuery<MeResponse>({
        queryKey: ["auth", "me"],
        queryFn: async () => {
            const response = await api.get<MeResponse>("/auth/me");
            return response.data;
        },
    });
};
