'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Pet } from '@/interfaces/pets';
import Link from 'next/link';

export default function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        // Now calls http://localhost:3000/api/pets
        const response = await api.get('/api/users');
        setPets(response.data);
      } catch (err) {
        setError('Error al cargar las mascotas');
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Lista de Mascotas</h1>

      {loading && <p>Cargando mascotas...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <ul className="space-y-4">
          {pets.map((pet) => (
            <li
              key={pet.id}
              className="p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition"
            >
              <Link href={`/vets/pets/${pet.id}`} className="block">
                <h2 className="text-xl font-semibold">{pet.name}</h2>
                <p>Especie: {pet.species}</p>
                <p>Edad: {pet.age} años</p>
                <p>Dueño: {pet.ownerName}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
