export interface SystemState {
    isMobile: boolean;
}
export declare const setIsMobile: import("@reduxjs/toolkit").ActionCreatorWithPayload<boolean, "system/setIsMobile">;
declare const _default: import("redux").Reducer<SystemState>;
export default _default;
