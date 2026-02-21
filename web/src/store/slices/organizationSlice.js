import { createSlice } from '@reduxjs/toolkit';
import { fetchUserOrganizations, createOrganization } from '../api/authApi';
const initialState = {
    items: [],
    isLoading: false,
    error: null,
};
const organizationSlice = createSlice({
    name: 'organization',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // fetchUserOrganizations
        builder
            .addCase(fetchUserOrganizations.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
            .addCase(fetchUserOrganizations.fulfilled, (state, action) => {
            state.isLoading = false;
            state.items = action.payload;
        })
            .addCase(fetchUserOrganizations.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
        // createOrganization
        builder
            .addCase(createOrganization.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
            .addCase(createOrganization.fulfilled, (state, action) => {
            state.isLoading = false;
            state.items.push(action.payload);
        })
            .addCase(createOrganization.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
    },
});
export default organizationSlice.reducer;
