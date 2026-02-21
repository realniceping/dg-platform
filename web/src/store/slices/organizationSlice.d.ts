export interface OrganizationState {
    items: Organization[];
    isLoading: boolean;
    error: string | null;
}
declare const _default: import("redux").Reducer<OrganizationState>;
export default _default;
