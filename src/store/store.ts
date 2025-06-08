import { configureStore } from '@reduxjs/toolkit';
import { userApi } from '@/services/user.service';
import { setupListeners } from '@reduxjs/toolkit/query';
import authReducer from '../feature/authSlice';
import usersReducer from '../feature/usersSlice';
import petsReducer from '../feature/petsSlice';

export const store = configureStore({
  reducer: {
    [userApi.reducerPath]: userApi.reducer,
    auth: authReducer,
    users: usersReducer,
    pets: petsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
})

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;