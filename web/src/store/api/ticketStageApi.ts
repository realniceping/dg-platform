import { createAsyncThunk } from '@reduxjs/toolkit';
import http from '../../api/axiosInstance';

/**
 * Fetch all ticket stages for the current organization
 */
export const fetchTicketStages = createAsyncThunk(
  'ticketStages/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await http.get<{ stages: TicketStage[] }>('/stages');
      return res.data.stages;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch stages');
    }
  }
);

/**
 * Create a new ticket stage
 */
export const createTicketStage = createAsyncThunk(
  'ticketStages/create',
  async (payload: CreateTicketStagePayload, { rejectWithValue }) => {
    try {
      const res = await http.post<TicketStage>('/stages', payload);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create stage');
    }
  }
);

/**
 * Update an existing ticket stage
 */
export const updateTicketStage = createAsyncThunk(
  'ticketStages/update',
  async (payload: UpdateTicketStagePayload, { rejectWithValue }) => {
    if (!payload.tcst_id) {
      return rejectWithValue('Stage ID is required');
    }

    try {
      const { tcst_id, ...data } = payload;
      const res = await http.put<TicketStage>(`/stages/${tcst_id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update stage');
    }
  }
);

/**
 * Delete a ticket stage
 */
export const deleteTicketStage = createAsyncThunk(
  'ticketStages/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await http.delete(`/stages/${id}`);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete stage');
    }
  }
);
