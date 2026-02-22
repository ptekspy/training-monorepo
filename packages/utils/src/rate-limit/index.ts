export function canRetry(attempt: number) {
    return attempt < 3;
}
