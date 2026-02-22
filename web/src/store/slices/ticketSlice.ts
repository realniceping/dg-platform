import { createSlice } from '@reduxjs/toolkit';
import {
  fetchTickets,
  createTicket,
  getTicket,
  updateTicket,
  deleteTicket,
} from '../api/ticketApi';

type TicketsState = {
  items: Record<string, Ticket>; // Normalized: { tc_id: Ticket }
  currentDetail: Ticket | null;
  isLoading: boolean;
  isDetailLoading: boolean;
  error: string | null;
  currentPage: number;
  pageSize: number;
  total: number;
  lastPage: number;
  filters: {
    page?: number;
    per_page?: number;
    stage_id?: string;
  };
};

const initialState: TicketsState = {
  items: {},
  currentDetail: null,
  isLoading: false,
  isDetailLoading: false,
  error: null,
  currentPage: 1,
  pageSize: 15,
  total: 0,
  lastPage: 1,
  filters: {},
};

const ticketSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    clearDetail: (state) => {
      state.currentDetail = null;
    },
  },
  extraReducers: (builder) => {
    // fetchTickets
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.isLoading = false;
        // Accumulate items instead of replacing
        action.payload.data.forEach((ticket) => {
          state.items[ticket.tc_id] = ticket;
        });
        state.currentPage = action.payload.current_page;
        state.pageSize = action.payload.per_page;
        state.total = action.payload.total;
        state.lastPage = action.payload.last_page;
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // createTicket
    builder
      .addCase(createTicket.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createTicket.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items[action.payload.tc_id] = action.payload;
      })
      .addCase(createTicket.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // getTicket
    builder
      .addCase(getTicket.pending, (state) => {
        state.isDetailLoading = true;
        state.error = null;
      })
      .addCase(getTicket.fulfilled, (state, action) => {
        state.isDetailLoading = false;
        state.currentDetail = action.payload;
        state.items[action.payload.tc_id] = action.payload;
      })
      .addCase(getTicket.rejected, (state, action) => {
        state.isDetailLoading = false;
        state.error = action.payload as string;
      });

    // updateTicket
    builder
      .addCase(updateTicket.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateTicket.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items[action.payload.tc_id] = action.payload;
        if (state.currentDetail?.tc_id === action.payload.tc_id) {
          state.currentDetail = action.payload;
        }
      })
      .addCase(updateTicket.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // deleteTicket
    builder
      .addCase(deleteTicket.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteTicket.fulfilled, (state, action) => {
        state.isLoading = false;
        delete state.items[action.payload];
      })
      .addCase(deleteTicket.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearDetail } = ticketSlice.actions;
export default ticketSlice.reducer;
