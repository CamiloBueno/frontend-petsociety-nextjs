'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { Pet } from '@/interfaces/pets';

export default function PetDetailPage() {
  const { id } = useParams();
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await api.get(`/pets/${id}`);
        setPet(response.data);
      } catch (err) {
        setError('No se pudo cargar la información de la mascota.');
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

      {pet && (
        <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg">
          <h1 className="text-3xl font-bold mb-4">{pet.name}</h1>
          <p>
            <strong>Especie:</strong> {pet.species}
          </p>
          <p>
            <strong>Edad:</strong> {pet.age} años
          </p>
          <p>
            <strong>Dueño:</strong> {pet.ownerName}
          </p>
        </div>
      )}
    </div>
  );
}
