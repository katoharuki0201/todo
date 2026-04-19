import { useState, useEffect } from "react";
import { TextAlignStart, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../components/elements/Header";
import TaskCard from "../components/common/TaskCard";
import { useTasks } from "../api/tasks";
import { useToggleTask } from "../api/tasks/toggle";

type TaskProgressBarProps = {
    total: number;
    completed: number;
};

function TaskProgressBar({ total, completed }: TaskProgressBarProps) {
    const [displayPercentage, setDisplayPercentage] = useState(0);

    const rawPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    const targetPercentage = Math.min(Math.max(rawPercentage, 0), 100);

    const radius = 90;
    const strokeWidth = 27;
    const r = 76.5;

    const circumference = r * 2 * Math.PI;
    const offset = circumference - (displayPercentage / 100) * circumference;

    useEffect(() => {
        const timer = setTimeout(() => {
            setDisplayPercentage(targetPercentage);
        }, 100);

        return () => clearTimeout(timer);
    }, [targetPercentage]);

    return (
        <div className="bg-primary rounded-4xl pt-12 pb-7">
            <div className="relative flex items-center justify-center">
                <svg
                    height={radius * 2}
                    width={radius * 2}
                    className="-rotate-90"
                >
                    <circle
                        cx={radius}
                        cy={radius}
                        r={r}
                        fill="transparent"
                        stroke="rgba(255, 255, 255, 0.2)"
                        strokeWidth={strokeWidth}
                    />
                    <circle
                        cx={radius}
                        cy={radius}
                        r={r}
                        fill="transparent"
                        stroke="white"
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        className="transition-all duration-500 ease-out"
                    />
                </svg>
                <div className="absolute text-2xl font-bold text-white">
                    {targetPercentage}%
                </div>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 font-semibold text-white">
                <span>{completed}</span>
                <span>/</span>
                <span>{total}</span>
            </div>
        </div>
    );
}

function HomePage() {
    const navigate = useNavigate();
    const { data, isLoading, error } = useTasks();
    const { mutate: toggleTask, isPending: isToggling } = useToggleTask();
    const tasks = data?.tasks ?? [];
    const sortedTasks = [...tasks].sort((a, b) => {
        if (a.completed !== b.completed) {
            return Number(a.completed) - Number(b.completed);
        }

        return a.id - b.id;
    });
    const completedTasks = tasks.filter((task) => task.completed).length;

    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Home"
                left={{
                    to: "/home",
                    children: <TextAlignStart strokeWidth={2.4} />,
                }}
                right={{
                    to: "/filter",
                    children: <Search strokeWidth={2.4} />,
                }}
            />

            <TaskProgressBar total={tasks.length} completed={completedTasks} />

            <div className="flex flex-col gap-4">
                <p className="font-bold">All</p>
                {isLoading && (
                    <p className="text-center font-semibold">読み込み中...</p>
                )}
                {error && (
                    <p className="text-error font-semibold">{error.message}</p>
                )}
                {!isLoading && !error && tasks.length === 0 && (
                    <p className="text-center font-semibold">
                        タスクはまだありません。
                    </p>
                )}
                {!isLoading && !error && tasks.length > 0 && (
                    <ul className="flex flex-col gap-4">
                        {sortedTasks.map((task) => (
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

export default HomePage;
