import { Circle, CircleCheck } from "lucide-react";

type TaskCardProps = {
    id?: number;
    title?: string;
    completed?: boolean;
    onToggle?: (id: number) => void;
    onClick?: () => void;
    disabled?: boolean;
};

function TaskCard({
    id,
    title = "タスク1",
    completed = false,
    onToggle,
    onClick,
    disabled = false,
}: TaskCardProps) {
    return (
        <li
            className={`border-secondary flex items-center gap-3 rounded-2xl border-3 px-5 py-5 transition-all duration-200 outline-none ${
                completed ? "bg-secondary" : ""
            }`}
            onClick={onClick}
        >
            <button
                type="button"
                disabled={disabled}
                onClick={(event) => {
                    event.stopPropagation();

                    if (id === undefined || !onToggle) {
                        return;
                    }

                    onToggle(id);
                }}
                className="disabled:opacity-50"
            >
                {completed ? (
                    <CircleCheck strokeWidth={2.4} className="text-primary" />
                ) : (
                    <Circle strokeWidth={2.4} className="text-primary" />
                )}
            </button>
            <p
                className={`font-semibold ${completed ? "line-through" : ""} ${
                    onClick ? "cursor-pointer" : ""
                }`}
            >
                {title}
            </p>
        </li>
    );
}

export default TaskCard;
