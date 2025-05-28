'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { User } from '@/interfaces/users';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await api.get('/users');
        setUsers(response.data);
      } catch (err) {
        setError('Error al cargar las usuarios');
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Lista de Usuarios</h1>

      {loading && <p>Cargando mascotas...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <ul className="space-y-4">
          {users.map((user) => (
            <li
              key={user.id}
              className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold">{user.name} {user.lastname}</h2>
              <p>Correo: {user.email}</p>
              <p>Didirección: {user.address} años</p>
              <p>Telefono: {user.phone}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
