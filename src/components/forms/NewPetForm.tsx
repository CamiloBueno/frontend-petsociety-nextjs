'use client';

import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

interface PetFormData {
  name: string;
  species: string;
  age: number;
  ownerId: string;
}

interface Owner {
  id: string;
  name: string;
  lastname: string;
}

export default function PetForm() {
  const { register, handleSubmit, reset } = useForm<PetFormData>();
  const [owners, setOwners] = useState<Owner[]>([]);

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const res = await api.get('/api/users/user/owner');
        setOwners(res.data);
      } catch (err) {
        console.error('Error al cargar los dueños', err);
      }
    };

    fetchOwners();
  }, []);

  const onSubmit = async (data: PetFormData) => {
    try {
      await api.post('/api/pets', data);
      alert('Mascota registrada con éxito');
      reset();
    } catch (err) {
      alert('Error al registrar la mascota');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">
      <input
        type="text"
        {...register('name', { required: true })}
        placeholder="Nombre de la mascota"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <input
        type="text"
        {...register('species', { required: true })}
        placeholder="Especie"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <input
        type="number"
        {...register('age', { required: true })}
        placeholder="Edad"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <select
        {...register('ownerId', { required: true })}
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      >
        <option value="">Seleccionar dueño</option>
        {owners.map((owner) => (
          <option key={owner.id} value={owner.id}>
            {owner.name} {owner.lastname}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition"
      >
        Registrar Mascota
      </button>
    </form>
  );
}
