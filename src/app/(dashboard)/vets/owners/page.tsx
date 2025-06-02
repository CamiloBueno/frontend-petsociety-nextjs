// File: src/app/(dashboard)/vets/owners/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { User } from '@/interfaces/users';
import Link from 'next/link';

export default function VetsOwnersPage() {
  const [owners, setOwners] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        // Only fetch users whose role is "owner"
        // Your backend should accept this query and filter accordingly.
        const response = await api.get('/api/users/user/owner');
        setOwners(response.data);
      } catch (err) {
        setError('Error al cargar los dueños de mascotas');
      } finally {
        setLoading(false);
      }
    };

    fetchOwners();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Lista de Dueños</h1>

      {loading && <p>Cargando dueños...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <ul className="space-y-4">
          {owners.map((owner) => (
            <li
              key={owner.id}
              className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition"
            >
              <Link href={`/vets/owners/${owner.id}`} className="block">
                <h2 className="text-xl font-semibold">
                  {owner.name} {owner.lastname}
                </h2>
                <p>Correo: {owner.email}</p>
                <p>Teléfono: {owner.phone}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
