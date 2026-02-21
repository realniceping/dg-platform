export interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;
}
export declare const setUser: import("@reduxjs/toolkit").ActionCreatorWithPayload<User | null, "auth/setUser">, clearError: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"auth/clearError">;
declare const _default: import("redux").Reducer<AuthState>;
export default _default;
