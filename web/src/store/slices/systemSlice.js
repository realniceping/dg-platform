import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    isMobile: window.innerWidth < 768,
};
const systemSlice = createSlice({
    name: 'system',
    initialState,
    reducers: {
        setIsMobile: (state, action) => {
            state.isMobile = action.payload;
        },
    },
});
export const { setIsMobile } = systemSlice.actions;
export default systemSlice.reducer;
