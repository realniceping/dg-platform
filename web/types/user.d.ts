type User = {
    user_id: string,
    email: string,
    name: string,
    selected_org_id?: string | null,
    selected_organization?: Organization | null,
}