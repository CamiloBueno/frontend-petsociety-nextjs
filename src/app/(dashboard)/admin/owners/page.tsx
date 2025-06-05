'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { User } from '@/interfaces/users';
import Link from 'next/link';
import { useGetUsersQuery } from '@/services/user.service';

export default function PetsPage() {
  const { data: users, error, isLoading } = useGetUsersQuery(null);
  //const [users, setUsers] = useState<User[]>([]);
  //const [loading, setLoading] = useState(true);
  console.log(users);
  //const [error, setError] = useState<string | null>(null);

  /*
  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await api.get('/api/users');
        setUsers(response.data);
      } catch (err) {
        setError('Error al cargar los usuarios');
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);
  */

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-600 mb-6">Lista de Usuarios</h1>
      
      <Link href="/admin/owners/create" className="text-white">
        <button className="mb-4 px-4 py-2 bg-green-300 text-white rounded-lg hover:bg-blue-300 transition">
          Crear Nuevo Usuario
        </button>
      </Link>
      
      {isLoading && <p>Cargando...</p>}
      {error && (<p className="text-red-500">
            {typeof error === 'string'? error: 'status' in error
            ? `Error ${error.status}: ${JSON.stringify(error.data)}`
            : error?.message || 'Ocurrió un error'}
        </p>
      )}

      {!isLoading && !error && (
        <ul className="space-y-4">
          {users?.map((user) => (
            <li
              key={user.id}
              className="p-4 border rounded-lg shadow-sm bg-gray-600 hover:shadow-md transition"
            >
              <Link href={`/admin/owners/${user.id}`} className="block">
                <h2 className="text-xl font-semibold">{user.name}</h2>
                <p>Telefono: {user.phone}</p>
                <p>correo: {user.email} años</p>
                <p>role: {user.roles}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
