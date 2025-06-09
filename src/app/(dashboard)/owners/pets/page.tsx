'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { getPetsByOwner } from '@/feature/petsSlice';
import { RequireAuth } from '@/components/RequireAuth';

export default function PetsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, role } = useSelector((state: RootState) => state.auth);
  const id = user?.id || '';
  const { pets, loading, error } = useSelector((state: RootState) => state.pets);

  useEffect(() => {
    dispatch(getPetsByOwner(id));
  }, [dispatch]);

  return (
    <RequireAuth allowedRoles={['owner']}>
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Lista de Mascotas</h1>

      {loading && <p>Cargando mascotas...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <ul className="space-y-4">
          {pets.map((pet) => (
            <li
              key={pet.id}
              className="p-4 border rounded-lg shadow-sm bg-gray-600 hover:shadow-md transition"
            >
              <Link href={`/owners/pets/${pet.id}`} className="block">
                <h2 className="text-xl font-semibold">{pet.name}</h2>
                <p>Especie: {pet.species}</p>
                <p>Edad: {pet.age} años</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
    </RequireAuth>
  );
}
