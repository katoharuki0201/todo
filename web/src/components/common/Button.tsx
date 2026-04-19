type Variant = "primary" | "cancel" | "destructive";

type Props = {
    variant?: Variant;
    children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const variantStyles: Record<Variant, string> = {
    primary: "bg-primary text-white",
    cancel: "bg-secondary text-foreground",
    destructive: "bg-secondary text-error",
};

function Button({ variant = "primary", children, ...props }: Props) {
    return (
        <button
            className={`w-full rounded-2xl py-4 font-semibold transition-all duration-200 outline-none hover:opacity-70 ${variantStyles[variant]}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;
