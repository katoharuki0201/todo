import { Link, useNavigate } from "react-router-dom";

type HeaderItem = {
    to?: string;
    back?: boolean;
    children: React.ReactNode;
};

type HeaderProps = {
    title: string;
    left?: HeaderItem;
    right?: HeaderItem;
};

function Header({ title, left, right }: HeaderProps) {
    const navigate = useNavigate();

    return (
        <header className="grid grid-cols-[52px_1fr_52px]">
            {left ? (
                left.back ? (
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="border-secondary flex h-13 w-13 items-center justify-center rounded-2xl border-3"
                    >
                        {left.children}
                    </button>
                ) : (
                    <Link
                        to={left.to ?? "/"}
                        className="border-secondary flex h-13 w-13 items-center justify-center rounded-2xl border-3"
                    >
                        {left.children}
                    </Link>
                )
            ) : (
                <div />
            )}
            <h1 className="flex items-center justify-center text-2xl font-bold">
                {title}
            </h1>
            {right ? (
                <Link
                    to={right.to ?? "/"}
                    className="border-secondary flex h-13 w-13 items-center justify-center rounded-2xl border-3"
                >
                    {right.children}
                </Link>
            ) : (
                <div />
            )}
        </header>
    );
}

export default Header;
