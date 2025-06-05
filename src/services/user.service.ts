import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { UserType } from '@/interfaces/users';
import Cookies from 'js-cookie';

export const userApi = createApi({
  reducerPath: 'UserApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api/',
    prepareHeaders: (headers) => {
      const token = Cookies.get('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getUsers: builder.query<UserType[], null>({
      query: () => 'users',
    }),
    getUserById: builder.query<UserType, { id: string }>({
      query: ({ id }) => `users/${id}`,
    }),
  }),
});

export const { useGetUsersQuery, useGetUserByIdQuery } = userApi;
