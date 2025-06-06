import { configureStore } from '@reduxjs/toolkit';
import { userApi } from '@/services/user.service';
import { setupListeners } from '@reduxjs/toolkit/query';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    [userApi.reducerPath]: userApi.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
})

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;