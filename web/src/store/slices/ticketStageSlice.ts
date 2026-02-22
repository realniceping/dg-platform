import { createSlice } from '@reduxjs/toolkit';
import { fetchTicketStages, createTicketStage, updateTicketStage, deleteTicketStage } from '../api/ticketStageApi';

type TicketStagesState = {
  items: TicketStage[];
  isLoading: boolean;
  error: string | null;
};

const initialState: TicketStagesState = {
  items: [],
  isLoading: false,
  error: null,
};

const ticketStageSlice = createSlice({
  name: 'ticketStages',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // fetchTicketStages
    builder
      .addCase(fetchTicketStages.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTicketStages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchTicketStages.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // createTicketStage
    builder
      .addCase(createTicketStage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTicketStage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items.push(action.payload);
      })
      .addCase(createTicketStage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // updateTicketStage
    builder
      .addCase(updateTicketStage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateTicketStage.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.items.findIndex((stage) => stage.tcst_id === action.payload.tcst_id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateTicketStage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // deleteTicketStage
    builder
      .addCase(deleteTicketStage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteTicketStage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = state.items.filter((stage) => stage.tcst_id !== action.payload);
      })
      .addCase(deleteTicketStage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export default ticketStageSlice.reducer;
