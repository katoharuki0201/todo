import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";
import { useAuthStore } from "../stores/authStore";
import { useLogin, type LoginRequest } from "../api/auth/login";

function LoginPage() {
    const { register, handleSubmit } = useForm<LoginRequest>();
    const { mutate: login, isPending, isError } = useLogin();
    const setAuth = useAuthStore((state) => state.login);
    const navigate = useNavigate();

    const onSubmit = (data: LoginRequest) => {
        login(data, {
            onSuccess: (response) => {
                setAuth(response.user, response.token);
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
                <Button type="submit" disabled={isPending}>
                    {isPending ? "ログイン中..." : "ログイン"}
                </Button>
            </form>

            {isError && (
                <p className="text-error text-sm font-bold">
                    メールアドレスまたはパスワードが正しくありません
                </p>
            )}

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
