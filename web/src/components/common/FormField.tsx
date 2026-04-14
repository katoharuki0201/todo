type FormFieldProps = {
    label: string;
    id: string;
    type: string;
    name: string;
    autoComplete?: string;
    placeholder: string;
    defaultValue?: string;
    disabled?: boolean;
    required?: boolean;
};

function FormField({
    label,
    id,
    type = "text",
    name,
    autoComplete,
    placeholder,
    defaultValue,
    disabled,
    required = true,
}: FormFieldProps) {
    return (
        <div>
            <label htmlFor={id} className="font-bold">
                {label}
            </label>
            <input
                id={id}
                type={type}
                name={name}
                autoComplete={autoComplete}
                placeholder={placeholder}
                defaultValue={defaultValue}
                disabled={disabled}
                required={required}
                className="border-secondary text-foreground focus:border-primary mt-2 w-full rounded-2xl border-3 px-5 py-3 font-bold transition-all duration-200 outline-none"
            />
        </div>
    );
}

export default FormField;
