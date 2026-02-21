import { createSlice } from '@reduxjs/toolkit';
import { checkAuth, login, logout } from '../api/authApi';
const initialState = {
    user: null,
    isLoading: false,
    error: null,
};
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
            // state.isAuthenticated = !!action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        // checkAuth
        builder
            .addCase(checkAuth.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
            .addCase(checkAuth.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload;
            // state.isAuthenticated = true;
            // state.error = null;
        })
            .addCase(checkAuth.rejected, (state, action) => {
            state.isLoading = false;
            state.user = null;
            state.error = action.payload;
        });
        // login
        builder
            .addCase(login.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
            .addCase(login.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload?.user || null;
            // state.error = null;
        })
            .addCase(login.rejected, (state, action) => {
            state.isLoading = false;
            state.user = null;
            state.error = action.payload;
        });
        // logout
        builder
            .addCase(logout.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
            .addCase(logout.fulfilled, (state) => {
            state.isLoading = false;
            state.user = null;
            state.error = null;
        })
            .addCase(logout.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
    },
});
export const { setUser, clearError } = authSlice.actions;
export default authSlice.reducer;
