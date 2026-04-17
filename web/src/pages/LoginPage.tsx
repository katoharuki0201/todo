import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";
import { useAuthStore } from "../stores/authStore";
import api from "../lib/axios";

type LoginInput = {
    email: string;
    password: string;
};

function LoginPage() {
    const { register, handleSubmit } = useForm<LoginInput>();
    const login = useAuthStore((state) => state.login);
    const navigate = useNavigate();

    const onSubmit = async (data: LoginInput) => {
        const response = await api.post("/auth/login", data);
        login(response.data.user, response.data.token);
        navigate("/home");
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
                        required
                        {...register("email")}
                    />
                    <FormField
                        label="パスワード"
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="password123"
                        required
                        {...register("password")}
                    />
                </div>
                <Button type="submit">ログイン</Button>
            </form>

            <div className="flex items-center gap-4 font-bold">
                <div className="bg-foreground h-0.5 flex-1"></div>
                <span>or</span>
                <div className="bg-foreground h-0.5 flex-1"></div>
            </div>

            <Link
                to="/signup"
                className="text-center text-[14px] font-bold underline transition-all duration-200 hover:opacity-70"
            >
                アカウントが未登録の方はこちら
            </Link>
        </div>
    );
}

export default LoginPage;
