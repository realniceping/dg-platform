export type postLoginPayloadSuccessType = {
    message: string;
    user: User;
    token: string;
};
export declare const checkAuth: import("@reduxjs/toolkit").AsyncThunk<User, void, import("@reduxjs/toolkit").AsyncThunkConfig>;
export declare const login: import("@reduxjs/toolkit").AsyncThunk<postLoginPayloadSuccessType | undefined, {
    email: string;
    password: string;
}, import("@reduxjs/toolkit").AsyncThunkConfig>;
export declare const logout: import("@reduxjs/toolkit").AsyncThunk<undefined, void, import("@reduxjs/toolkit").AsyncThunkConfig>;
export declare const fetchUserOrganizations: import("@reduxjs/toolkit").AsyncThunk<Organization[], void, import("@reduxjs/toolkit").AsyncThunkConfig>;
export declare const createOrganization: import("@reduxjs/toolkit").AsyncThunk<Organization, {
    name: string;
}, import("@reduxjs/toolkit").AsyncThunkConfig>;
