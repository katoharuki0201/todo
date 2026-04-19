import { useState } from "react";
import { MoveLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../components/elements/Header";
import TaskCard from "../components/common/TaskCard";
import { useTasks } from "../api/tasks";
import { useToggleTask } from "../api/tasks/toggle";

function FilterPage() {
    const navigate = useNavigate();
    const [showCompleted, setShowCompleted] = useState(true);
    const { data, isLoading, error } = useTasks();
    const { mutate: toggleTask, isPending: isToggling } = useToggleTask();
    const tasks = data?.tasks ?? [];
    const filteredTasks = tasks
        .filter((task) => task.completed === showCompleted)
        .sort((a, b) => a.id - b.id);

    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Filter"
                left={{
                    back: true,
                    children: <MoveLeft strokeWidth={2.4} />,
                }}
            />

            <div className="bg-secondary flex items-center rounded-xl p-1">
                <button
                    type="button"
                    onClick={() => setShowCompleted(true)}
                    className={`w-full rounded-lg py-3 font-semibold ${
                        showCompleted ? "bg-primary text-white" : ""
                    }`}
                >
                    完了
                </button>
                <button
                    type="button"
                    onClick={() => setShowCompleted(false)}
                    className={`w-full rounded-lg py-3 font-semibold ${
                        !showCompleted ? "bg-primary text-white" : ""
                    }`}
                >
                    未完了
                </button>
            </div>

            <div className="flex flex-col gap-4">
                {isLoading && (
                    <p className="text-center font-semibold">読み込み中...</p>
                )}
                {error && (
                    <p className="text-error font-semibold">{error.message}</p>
                )}
                {!isLoading && !error && filteredTasks.length === 0 && (
                    <p className="text-center font-semibold">
                        {showCompleted
                            ? "完了済みタスクはありません。"
                            : "未完了タスクはありません。"}
                    </p>
                )}
                {!isLoading && !error && filteredTasks.length > 0 && (
                    <ul className="flex flex-col gap-4">
                        {filteredTasks.map((task) => (
                            <TaskCard
                                key={task.id}
                                id={task.id}
                                title={task.title}
                                completed={task.completed}
                                onToggle={toggleTask}
                                onClick={() =>
                                    navigate(`/tasks/${task.id}/edit`)
                                }
                                disabled={isToggling}
                            />
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default FilterPage;
