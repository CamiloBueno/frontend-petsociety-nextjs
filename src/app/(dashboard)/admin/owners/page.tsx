'use client';

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User } from '@/interfaces/users';
import Link from 'next/link';
import { getAllUsers } from '@/feature/usersSlice';
import { RootState, AppDispatch } from '@/store/store';
import { RequireAuth } from '@/components/RequireAuth';

export default function PetsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading, error } = useSelector((state: RootState) => state.users);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

   return (
    <RequireAuth allowedRoles={['admin']}>
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-600 mb-6">Lista de Usuarios</h1>
      
      <Link href="/admin/owners/create" className="text-white">
        <button className="mb-4 px-4 py-2 bg-green-300 text-white rounded-lg hover:bg-blue-300 transition">
          Crear Nuevo Usuario
        </button>
      </Link>
      
      {loading && <p>Cargando...</p>}
      {error && (<p className="text-red-500">{error}</p>)}

      {!loading && !error && (
        <ul className="space-y-4">
          {users?.map((user: User) => (
            <li
              key={user.id}
              className="p-4 border rounded-lg shadow-sm bg-gray-600 hover:shadow-md transition"
            >
              <Link href={`/admin/owners/${user.id}`} className="block">
                <h2 className="text-xl font-semibold">{user.name} {user.lastname}</h2>
                <p>Telefono: {user.phone}</p>
                <p>correo: {user.email}</p>
                <p>role: {user.roles}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
    </RequireAuth>
  );
}