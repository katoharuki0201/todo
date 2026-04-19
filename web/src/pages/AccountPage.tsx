import { TextAlignStart, Search } from "lucide-react";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";

function AccountPage() {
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

            <form className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                    <FormField
                        label="メールアドレス"
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="test@example.com"
                        disabled
                    />
                    <FormField
                        label="ネーム"
                        id="name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="ユーザー名"
                        required
                    />
                </div>
                <div className="flex flex-col gap-4">
                    <Button type="submit">保存</Button>
                    <Button variant="cancel">キャンセル</Button>
                </div>
                <Button variant="logout">ログアウト</Button>
            </form>
        </div>
    );
}

export default AccountPage;
