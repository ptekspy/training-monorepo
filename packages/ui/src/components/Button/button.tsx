type Props = { label: string };

export const Button = ({ label }: Props) => {
    return (
        <button className="rounded-md px-3 py-2 text-sm font-medium">
            {label}
        </button>
    );
};
