type Props = { orderId: string; createdAt: string };

export const OrderRow = ({ orderId, createdAt }: Props) => {
    return (
        <div>
            <strong>{orderId}</strong>
            <span>{new Date(createdAt).toLocaleDateString("en-GB")}</span>
        </div>
    );
};
