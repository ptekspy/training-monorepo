export function calculateTax(amount: number) {
    return amount * 0.2;
}

export function calculateTotal(amount: number) {
    return amount + calculateTax(amount);
}
