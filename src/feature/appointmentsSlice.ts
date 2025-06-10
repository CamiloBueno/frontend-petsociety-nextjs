import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@/lib/api';
import { Appointment } from '@/interfaces/appointments';

export const getAllAppointments = createAsyncThunk(
  'appointments/getAllAppointments',
  async (_, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      const response = await api.get('/api/appointments', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch appointments');
    }
  }
);

export const getAppointmentsByOwnerId = createAsyncThunk(
  'appointments/getAppointmentsByOwnerId',
  async (ownerId: string, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      const response = await api.get(`/api/appointments/user/${ownerId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch appointments for owner');
    }
  }
);

export const getAppointmentById = createAsyncThunk(
  'appointments/getAppointmentById',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      const response = await api.get(`/api/appointments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch appointment');
    }
  }
);

export const createAppointment = createAsyncThunk(
  'appointments/createAppointment',
  async (newAppointment: Omit<Appointment, 'id'>, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      const response = await api.post('/api/appointments', newAppointment, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create appointment');
    }
  }
);

export const updateAppointment = createAsyncThunk(
  'appointments/updateAppointment',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      const { id: _id, ...dataWithoutId } = data;
      const response = await api.put(`/api/appointments/${id}`, dataWithoutId, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update appointment');
    }
  }
);

export const deleteAppointment = createAsyncThunk(
  'appointments/deleteAppointment',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      await api.delete(`/api/appointments/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete appointment');
    }
  }
);

const initialState = {
  appointments: [] as Appointment[],
  appointment: null as Appointment | null,
  loading: false,
  error: null as string | null,
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get all
      .addCase(getAllAppointments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllAppointments.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload;
        state.error = null;
      })
      .addCase(getAllAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get by owner id
      .addCase(getAppointmentsByOwnerId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAppointmentsByOwnerId.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload;
        state.error = null;
      })
      .addCase(getAppointmentsByOwnerId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get by id
      .addCase(getAppointmentById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAppointmentById.fulfilled, (state, action) => {
        state.loading = false;
        state.appointment = action.payload;
        state.error = null;
      })
      .addCase(getAppointmentById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create
      .addCase(createAppointment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createAppointment.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments.push(action.payload);
        state.error = null;
      })
      .addCase(createAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update
      .addCase(updateAppointment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAppointment.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.appointments.findIndex(a => a.id === action.payload.id);
        if (index !== -1) {
          state.appointments[index] = action.payload;
        }
        state.appointment = action.payload;
        state.error = null;
      })
      .addCase(updateAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete
      .addCase(deleteAppointment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAppointment.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = state.appointments.filter(a => a.id !== action.payload);
        state.error = null;
      })
      .addCase(deleteAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default appointmentsSlice.reducer;