import { MoveLeft } from "lucide-react";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";

function EditTaskPage() {
    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Todo"
                left={{
                    to: "/home",
                    children: <MoveLeft strokeWidth={2.4} />,
                }}
            />

            <form className="flex flex-col gap-8">
                <FormField
                    label="タイトル"
                    id="title"
                    type="text"
                    name="title"
                    placeholder="例: 買い物"
                    defaultValue="タスク1"
                    required
                />

                <div className="flex flex-col gap-4">
                    <Button type="submit">作成</Button>
                    <Button variant="cancel">キャンセル</Button>
                </div>
            </form>
        </div>
    );
}

export default EditTaskPage;
