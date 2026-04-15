import { TextAlignStart, Search } from "lucide-react";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";

function CreateTaskPage() {
    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Create"
                left={{
                    to: "/tasks/new",
                    children: <TextAlignStart strokeWidth={2.4} />,
                }}
                right={{
                    to: "/filter",
                    children: <Search strokeWidth={2.4} />,
                }}
            />

            <form className="flex flex-col gap-8">
                <FormField
                    label="タイトル"
                    id="title"
                    type="text"
                    name="title"
                    placeholder="例: 買い物"
                    required
                />

                <Button type="submit">作成</Button>
            </form>
        </div>
    );
}

export default CreateTaskPage;
