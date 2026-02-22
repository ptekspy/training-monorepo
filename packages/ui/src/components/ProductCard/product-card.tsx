function formatPrice(price: number) {
    return `£${price.toFixed(2)}`;
}

export const ProductCard = ({ price }: { price: number }) => {
    return (
        <div>
            <span>
                {formatPrice(price)}
            </span>
        </div>
    );
}
