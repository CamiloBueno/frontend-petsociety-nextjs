'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { User } from '@/interfaces/users';

export default function UserDetailPage() {
  const { id } = useParams();
  const [user, setuser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await api.get(`/users/${id}`);
        setuser(response.data);
      } catch (err) {
        setError('No se pudo cargar la información de la usuario.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchPet();
  }, [id]);

  return (
    <div className="p-8">
      {loading && <p>Cargando información de la mascota...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {user && (
        <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg">
            <h1 className="text-3xl font-bold mb-4">{user.name} {user.lastname}</h1>
            <p>Correo: {user.email}</p>
            <p>Didirección: {user.address} años</p>
            <p>Telefono: {user.phone}</p>
        </div>
      )}
    </div>
  );
}
