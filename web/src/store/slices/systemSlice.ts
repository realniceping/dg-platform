import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface SystemState {
  isMobile: boolean;
}

const initialState: SystemState = {
  isMobile: window.innerWidth < 768,
};

const systemSlice = createSlice({
  name: 'system',
  initialState,
  reducers: {
    setIsMobile: (state, action: PayloadAction<boolean>) => {
      state.isMobile = action.payload;
    },
  },
});

export const { setIsMobile } = systemSlice.actions;
export default systemSlice.reducer;
