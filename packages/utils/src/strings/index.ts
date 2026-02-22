function isNonEmptyString(value: string) {
    return value.trim() !== "";
}

export function hasValue(value: string | null | undefined) {
    return value !== null && value !== undefined && isNonEmptyString(value);
}
