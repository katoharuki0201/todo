import { MoveLeft } from "lucide-react";
import Header from "../components/elements/Header";
import TaskCard from "../components/common/TaskCard";

function FilterPage() {
    return (
        <div className="flex flex-col gap-8">
            <Header
                title="Filter"
                left={{
                    to: "/home",
                    children: <MoveLeft strokeWidth={2.4} />,
                }}
            />

            <div className="bg-secondary flex items-center rounded-xl p-1">
                <button className="bg-primary w-full rounded-lg py-3 font-semibold text-white">
                    完了
                </button>
                <button className="w-full rounded-lg py-3 font-semibold">
                    未完了
                </button>
            </div>

            <div className="flex flex-col gap-4">
                <p className="font-bold">All</p>
                <ul className="flex flex-col gap-4">
                    <TaskCard />
                    <TaskCard />
                    <TaskCard />
                    <TaskCard />
                    <TaskCard />
                    <TaskCard />
                    <TaskCard />
                    <TaskCard />
                </ul>
            </div>
        </div>
    );
}

export default FilterPage;
