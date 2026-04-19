import type { ComponentPropsWithoutRef } from "react";

type FormFieldProps = {
    label: string;
} & ComponentPropsWithoutRef<"input">;

function FormField({ label, id, ...props }: FormFieldProps) {
    return (
        <div>
            <label htmlFor={id} className="font-bold">
                {label}
            </label>
            <input
                id={id}
                {...props}
                className="border-secondary text-foreground focus:border-primary disabled:bg-secondary mt-2 w-full rounded-2xl border-3 px-5 py-3 font-bold transition-all duration-200 outline-none"
            />
        </div>
    );
}

export default FormField;
