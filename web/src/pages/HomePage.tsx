import { useState, useEffect } from "react";
import { TextAlignStart, Search } from "lucide-react";
import Header from "../components/elements/Header";
import TaskCard from "../components/common/TaskCard";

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

            <TaskProgressBar total={100} completed={5} />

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

export default HomePage;
