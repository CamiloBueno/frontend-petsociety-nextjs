'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import type { Metadata } from 'next';
import api from '@/lib/api';
import { User } from '@/interfaces/users';

interface Props{
    params: {
        id: string
    }
}

export function generateMetadata({params}: Props): Metadata{
    try {
        const {id} = params; 
        return {
            title: ` ${id} - product detail`,
            description: `Product Detail{id}`
        }
    } catch (error) {
        return {
            title: `Error product `,
            description: `Product Detail error`
        }
        
    }
}

export default function UserDetailPage({params}: Props) {
  const id = parseInt(params.id)
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get(`/api/users/${id}`);
        setUser(response.data);
      } catch (err) {
        setError('No se pudo cargar la información del usuario.');
      } finally {
        setLoading(false);
      }
    };

     if (id) {
      fetchUser();
    }
  }, [id]);

  return (
    <div className="p-8">
      {loading && <p>Cargando información del usuario...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {user && (
        <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg">
          <h1 className="text-3xl font-bold mb-4">
            {user.name} {user.lastname}
          </h1>
          <p>
            <strong>Correo:</strong> {user.email}
          </p>
          <p>
            <strong>Dirección:</strong> {user.address}
          </p>
          <p>
            <strong>Teléfono:</strong> {user.phone}
          </p>
        </div>
      )}
    </div>
  );
}
