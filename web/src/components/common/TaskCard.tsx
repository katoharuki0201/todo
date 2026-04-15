import { Circle } from "lucide-react";

function TaskCard() {
    return (
        <li className="border-secondary flex items-center gap-3 rounded-2xl border-3 px-5 py-5 transition-all duration-200 outline-none">
            <Circle strokeWidth={2.4} className="text-primary" />
            <p className="font-semibold">タスク1</p>
        </li>
    );
}

export default TaskCard;
