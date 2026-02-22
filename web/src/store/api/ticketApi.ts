import { createAsyncThunk } from '@reduxjs/toolkit';
import http from '../../api/axiosInstance';

/**
 * Fetch all tickets for the current organization (paginated)
 */
export const fetchTickets = createAsyncThunk(
  'tickets/fetch',
  async (
    params: { page?: number; per_page?: number; stage_id?: string } = {},
    { rejectWithValue }
  ) => {
    try {
      const queryParams = new URLSearchParams();
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.per_page) queryParams.append('per_page', params.per_page.toString());
      if (params.stage_id) queryParams.append('stage_id', params.stage_id);

      const res = await http.get<TicketsListResponse>(
        `/tickets${queryParams.toString() ? '?' + queryParams.toString() : ''}`
      );
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tickets');
    }
  }
);

/**
 * Create a new ticket
 */
export const createTicket = createAsyncThunk(
  'tickets/create',
  async (payload: CreateTicketPayload, { rejectWithValue }) => {
    try {
      const res = await http.post<Ticket>('/tickets', payload);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create ticket');
    }
  }
);

/**
 * Get a specific ticket by id
 */
export const getTicket = createAsyncThunk(
  'tickets/getDetail',
  async (tc_id: string, { rejectWithValue }) => {
    try {
      const res = await http.get<Ticket>(`/tickets/${tc_id}`);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch ticket');
    }
  }
);

/**
 * Update an existing ticket
 */
export const updateTicket = createAsyncThunk(
  'tickets/update',
  async (payload: UpdateTicketPayload, { rejectWithValue }) => {
    if (!payload.tc_id) {
      return rejectWithValue('Ticket ID is required');
    }

    try {
      const { tc_id, ...data } = payload;
      const res = await http.put<Ticket>(`/tickets/${tc_id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update ticket');
    }
  }
);

/**
 * Delete a ticket
 */
export const deleteTicket = createAsyncThunk(
  'tickets/delete',
  async (tc_id: string, { rejectWithValue }) => {
    try {
      await http.delete(`/tickets/${tc_id}`);
      return tc_id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete ticket');
    }
  }
);
