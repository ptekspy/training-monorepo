export function pickNameAndEmail(user: { name: string; email: string; age: number }) {
    return { name: user.name, email: user.email };
}
