import { Circle, CircleCheck } from "lucide-react";

type TaskCardProps = {
    title?: string;
    completed?: boolean;
};

function TaskCard({ title = "タスク1", completed = false }: TaskCardProps) {
    return (
        <li className="border-secondary flex items-center gap-3 rounded-2xl border-3 px-5 py-5 transition-all duration-200 outline-none">
            <Circle
                strokeWidth={2.4}
                className={
                    completed ? "fill-primary text-primary" : "text-primary"
                }
            />
            <p className="font-semibold">{title}</p>
        </li>
    );
}

export default TaskCard;
