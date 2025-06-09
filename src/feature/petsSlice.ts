import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '@/lib/api';
import { Pet } from '@/interfaces/pets';

export const getAllPets = createAsyncThunk(
  'pets/getAllPets',
  async (_, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      const response = await api.get('/api/pets', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pets');
    }
  }
);

export const getPetsByOwner = createAsyncThunk(
  'pets/getPetsByOwner',
  async (ownerId: string, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      const response = await api.get(`/api/pets/owner/${ownerId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pets by owner');
    }
  }
);

export const getPetById = createAsyncThunk(
  'pets/getPetById',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      const response = await api.get(`/api/pets/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pet');
    }
  }
);

export const createPet = createAsyncThunk(
  'pets/createPet',
  async (newPet: any, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;

      const petToSend = { ...newPet, age: Number(newPet.age) };

      const response = await api.post('/api/pets', petToSend, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create pet');
    }
  }
);

export const updatePet = createAsyncThunk(
  'pets/updatePet',
  async ({ id, data }: { id: string; data: any }, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;

      const petToSend = {
        name: data.name ?? '',
        species: data.species ?? '',
        breed: data.breed ?? '',
        size: data.size ?? '',
        age: Number(data.age),
        ownerId: data.ownerId ?? '',
      };

      if (
        !petToSend.name ||
        !petToSend.species ||
        !petToSend.breed ||
        !petToSend.size ||
        !petToSend.ownerId ||
        isNaN(petToSend.age)
      ) {
        return rejectWithValue('Todos los campos son obligatorios');
      }

      const response = await api.patch(`/api/pets/${id}`, petToSend, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update pet');
    }
  }
);

export const deletePet = createAsyncThunk(
  'pets/deletePet',
  async (id: string, { rejectWithValue, getState }) => {
    try {
      const state: any = getState();
      const token = state.auth?.token;
      await api.delete(`/api/pets/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete pet');
    }
  }
);

const initialState = {
  pets: [] as Pet[],
  pet: null as Pet | null,
  loading: false,
  error: null as string | null,
};

const petsSlice = createSlice({
  name: 'pets',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get all pets
      .addCase(getAllPets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllPets.fulfilled, (state, action) => {
        state.loading = false;
        state.pets = action.payload;
        state.error = null;
      })
      .addCase(getAllPets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get pets by owner
      .addCase(getPetsByOwner.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPetsByOwner.fulfilled, (state, action) => {
        state.loading = false;
        state.pets = action.payload;
        state.error = null;
      })
      .addCase(getPetsByOwner.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Get pet by id
      .addCase(getPetById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPetById.fulfilled, (state, action) => {
        state.loading = false;
        state.pet = action.payload;
        state.error = null;
      })
      .addCase(getPetById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create pet
      .addCase(createPet.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPet.fulfilled, (state, action) => {
        state.loading = false;
        state.pets.push(action.payload);
        state.error = null;
      })
      .addCase(createPet.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update pet
      .addCase(updatePet.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePet.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.pets.findIndex(pet => pet.id === action.payload.id);
        if (index !== -1) {
          state.pets[index] = action.payload;
        }
        state.pet = action.payload;
        state.error = null;
      })
      .addCase(updatePet.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete pet
      .addCase(deletePet.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePet.fulfilled, (state, action) => {
        state.loading = false;
        state.pets = state.pets.filter(pet => pet.id !== action.payload);
        state.error = null;
      })
      .addCase(deletePet.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default petsSlice.reducer;