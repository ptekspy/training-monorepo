export function isFeatureEnabled(flag: boolean | undefined) {
    if (flag === true) {
        return true;
    }
    return false;
}
