import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { MoveLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/elements/Header";
import FormField from "../components/common/FormField";
import Button from "../components/common/Button";
import { useTasks } from "../api/tasks";
import { useDeleteTask } from "../api/tasks/delete";
import { useUpdateTask } from "../api/tasks/update";

type EditTaskFormValues = {
    title: string;
};

function EditTaskPage() {
    const navigate = useNavigate();
    const { taskId } = useParams();
    const { data, isLoading, error } = useTasks();
    const {
        mutate: updateTask,
        isPending: isUpdating,
        error: updateError,
    } = useUpdateTask();
    const {
        mutate: deleteTask,
        isPending: isDeleting,
        error: deleteError,
    } = useDeleteTask();
    const { register, handleSubmit, reset } = useForm<EditTaskFormValues>({
        defaultValues: {
            title: "",
        },
    });
    const id = Number(taskId);
    const task = data?.tasks.find((item) => item.id === id);

    useEffect(() => {
        if (!task) {
            return;
        }

        reset({
            title: task.title,
        });
    }, [task, reset]);

    const onSubmit = (formData: EditTaskFormValues) => {
        updateTask(
            {
                id,
                title: formData.title,
            },
            {
                onSuccess: () => {
                    navigate("/home");
                },
            },
        );
    };

    const onCancel = () => {
        navigate("/home");
    };

    const onDelete = () => {
        deleteTask(id, {
            onSuccess: () => {
                navigate("/home");
            },
        });
    };

    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Todo"
                left={{
                    back: true,
                    children: <MoveLeft strokeWidth={2.4} />,
                }}
            />

            {isLoading && (
                <p className="text-center font-semibold">読み込み中...</p>
            )}
            {!isLoading && error && (
                <p className="text-error font-semibold">{error.message}</p>
            )}
            {!isLoading && !error && !task && (
                <p className="text-error font-semibold">
                    タスクが見つかりません。
                </p>
            )}

            {task && (
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-8"
                >
                    <FormField
                        label="タイトル"
                        id="title"
                        type="text"
                        placeholder="例: 買い物"
                        disabled={isUpdating}
                        {...register("title")}
                    />

                    {updateError && (
                        <p className="text-error font-semibold">
                            {updateError.message}
                        </p>
                    )}

                    <div className="flex flex-col gap-4">
                        <Button type="submit" disabled={isUpdating}>
                            {isUpdating ? "更新中..." : "更新"}
                        </Button>
                        <Button
                            type="button"
                            variant="cancel"
                            onClick={onCancel}
                            disabled={isUpdating || isDeleting}
                        >
                            キャンセル
                        </Button>
                    </div>
                    {deleteError && (
                        <p className="text-error font-semibold">
                            {deleteError.message}
                        </p>
                    )}
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={onDelete}
                        disabled={isUpdating || isDeleting}
                    >
                        {isDeleting ? "削除中..." : "削除"}
                    </Button>
                </form>
            )}
        </div>
    );
}

export default EditTaskPage;
