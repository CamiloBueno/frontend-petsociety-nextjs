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
    createUser: builder.mutation<UserType, Partial<UserType>>({
      query: (newUser) => ({
        url: 'users',
        method: 'POST',
        body: newUser,
      }),
    }),
    updateUser: builder.mutation<UserType, { id: string; data: Partial<UserType> }>({
      query: ({ id, data }) => ({
        url: `users/${id}`,
        method: 'PUT',
        body: data,
      }),
    }),
    deleteUser: builder.mutation<void, string>({
        query: (id) => ({
        url: `users/${id}`,
        method: 'DELETE',
        }),
    }),
  }),
});

export const {useGetUsersQuery, useGetUserByIdQuery, useCreateUserMutation, useUpdateUserMutation, useDeleteUserMutation} = userApi;
