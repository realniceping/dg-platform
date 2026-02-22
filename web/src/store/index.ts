import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import systemReducer from './slices/systemSlice';
import organizationReducer from './slices/organizationSlice';
import ticketStageReducer from './slices/ticketStageSlice';
import ticketReducer from './slices/ticketSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    system: systemReducer,
    organization: organizationReducer,
    ticketStages: ticketStageReducer,
    tickets: ticketReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
