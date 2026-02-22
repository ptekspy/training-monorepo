export const ProductCard = ({ price }: { price: number }) => {
    return (
        <div>
            <span>
                £{price.toFixed(2)}
            </span>
        </div>
    );
}
