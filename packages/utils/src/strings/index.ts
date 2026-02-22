export function hasValue(value: string | null | undefined) {
    return value !== null && value !== undefined && value.trim() !== "";
}
