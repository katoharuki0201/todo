import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { TextAlignStart, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";
import { useLogout } from "../api/auth/logout";
import { useMe } from "../api/auth/me";
import { useUpdateUser, type UpdateUserRequest } from "../api/user/update";
import { useAuthStore } from "../stores/authStore";

function AccountPage() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const logout = useAuthStore((state) => state.logout);
    const { data, isLoading, error } = useMe();
    const {
        mutate: updateUser,
        isPending: isUpdating,
        error: updateError,
    } = useUpdateUser();
    const {
        mutate: logoutUser,
        isPending: isLoggingOut,
        error: logoutError,
    } = useLogout();
    const { register, handleSubmit, reset } = useForm<UpdateUserRequest>({
        defaultValues: {
            id: 0,
            name: "",
        },
    });

    useEffect(() => {
        if (!data) {
            return;
        }

        reset({
            id: data.user.id,
            name: data.user.name,
        });
    }, [data, reset]);

    const onSubmit = (formData: UpdateUserRequest) => {
        updateUser(formData, {
            onSuccess: (response) => {
                queryClient.setQueryData(["auth", "me"], response);
                reset({
                    id: response.user.id,
                    name: response.user.name,
                });
            },
        });
    };

    const onCancel = () => {
        if (!data) {
            return;
        }

        reset({
            id: data.user.id,
            name: data.user.name,
        });
    };

    const onLogout = () => {
        logoutUser(undefined, {
            onSuccess: () => {
                logout();
                navigate("/");
            },
        });
    };

    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Account"
                left={{
                    to: "/account",
                    children: <TextAlignStart strokeWidth={2.4} />,
                }}
                right={{
                    to: "/filter",
                    children: <Search strokeWidth={2.4} />,
                }}
            />

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-8"
            >
                <input
                    type="hidden"
                    {...register("id", { valueAsNumber: true })}
                />
                <div className="flex flex-col gap-4">
                    <FormField
                        label="メールアドレス"
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="test@example.com"
                        value={data?.user.email ?? ""}
                        disabled
                    />
                    <FormField
                        label="ネーム"
                        id="name"
                        type="text"
                        autoComplete="name"
                        placeholder="ユーザー名"
                        required
                        disabled={isLoading || isUpdating || isLoggingOut}
                        {...register("name")}
                    />
                </div>
                {(error || updateError || logoutError) && (
                    <p className="text-error text-center text-sm font-bold">
                        {error?.message ??
                            updateError?.message ??
                            logoutError?.message}
                    </p>
                )}
                <div className="flex flex-col gap-4">
                    <Button
                        type="submit"
                        disabled={isLoading || isUpdating || isLoggingOut}
                    >
                        {isUpdating ? "保存中..." : "保存"}
                    </Button>
                    <Button
                        type="button"
                        variant="cancel"
                        onClick={onCancel}
                        disabled={isLoading || isUpdating || isLoggingOut}
                    >
                        キャンセル
                    </Button>
                </div>
                <Button
                    type="button"
                    variant="destructive"
                    onClick={onLogout}
                    disabled={isLoading || isUpdating || isLoggingOut}
                >
                    {isLoggingOut ? "ログアウト中..." : "ログアウト"}
                </Button>
            </form>
        </div>
    );
}

export default AccountPage;
