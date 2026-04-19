import { useForm } from "react-hook-form";
import { TextAlignStart, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";
import { useCreateTask, type CreateTaskRequest } from "../api/tasks/create";

function CreateTaskPage() {
    const navigate = useNavigate();
    const { register, handleSubmit, reset } = useForm<CreateTaskRequest>({
        defaultValues: {
            title: "",
        },
    });
    const { mutate, isPending, error } = useCreateTask();

    const onSubmit = (formData: CreateTaskRequest) => {
        mutate(formData, {
            onSuccess: () => {
                reset();
                navigate("/home");
            },
        });
    };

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

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-8"
            >
                <FormField
                    label="タイトル"
                    id="title"
                    type="text"
                    placeholder="例: 買い物"
                    disabled={isPending}
                    {...register("title")}
                />

                {error && (
                    <p className="text-error font-semibold">{error.message}</p>
                )}

                <Button type="submit" disabled={isPending}>
                    {isPending ? "作成中..." : "作成"}
                </Button>
            </form>
        </div>
    );
}

export default CreateTaskPage;
