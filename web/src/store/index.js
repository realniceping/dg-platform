import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import systemReducer from './slices/systemSlice';
import organizationReducer from './slices/organizationSlice';
export const store = configureStore({
    reducer: {
        auth: authReducer,
        system: systemReducer,
        organization: organizationReducer,
    },
});
