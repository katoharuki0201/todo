import { Link } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";

function LoginPage() {
    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Todo"
                left={{
                    to: "/signup",
                    children: <MoveLeft strokeWidth={2.4} />,
                }}
            />
            <form className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                    <FormField
                        label="メールアドレス"
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="test@example.com"
                    />
                    <FormField
                        label="パスワード"
                        id="password"
                        type="password"
                        name="password"
                        autoComplete="current-password"
                        placeholder="password123"
                    />
                </div>
                <Button type="submit">ログイン</Button>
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
