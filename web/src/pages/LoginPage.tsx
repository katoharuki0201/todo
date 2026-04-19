import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";
import { useAuthStore } from "../stores/authStore";
import { useLogin, type LoginRequest } from "../api/auth/login";

function LoginPage() {
    const { register, handleSubmit } = useForm<LoginRequest>();
    const login = useAuthStore((state) => state.login);
    const token = useAuthStore((state) => state.token);
    const navigate = useNavigate();

    const { mutate, isPending, error } = useLogin();

    if (token) {
        return <Navigate to="/home" replace />;
    }

    const onSubmit = (data: LoginRequest) => {
        mutate(data, {
            onSuccess: (response) => {
                login(response.token);
                navigate("/home");
            },
        });
    };

    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Todo"
                left={{
                    to: "/signup",
                    children: <MoveLeft strokeWidth={2.4} />,
                }}
            />
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-8"
            >
                <div className="flex flex-col gap-4">
                    <FormField
                        label="メールアドレス"
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="test@example.com"
                        {...register("email")}
                    />
                    <FormField
                        label="パスワード"
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="password123"
                        {...register("password")}
                    />
                </div>
                {error && (
                    <p className="text-error text-center text-sm font-bold">
                        {error.message}
                    </p>
                )}
                <Button type="submit" disabled={isPending}>
                    {isPending ? "ログイン中..." : "ログイン"}
                </Button>
            </form>

            <div className="flex items-center gap-4 font-bold">
                <div className="bg-foreground h-0.5 flex-1"></div>
                <span>or</span>
                <div className="bg-foreground h-0.5 flex-1"></div>
            </div>

            <Link
                to="/signup"
                className="text-center text-sm font-bold underline transition-all duration-200 hover:opacity-70"
            >
                アカウントが未登録の方はこちら
            </Link>
        </div>
    );
}

export default LoginPage;
