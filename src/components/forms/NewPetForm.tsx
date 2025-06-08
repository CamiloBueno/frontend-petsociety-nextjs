'use client';

import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPet } from '@/feature/petsSlice';
import { getAllOwners } from '@/feature/usersSlice';
import { AppDispatch, RootState } from '@/store/store';

interface PetFormData {
  name: string;
  species: string;
  breed: string;
  size: string;
  age: number;
  ownerId: string;
}

export default function NewPetForm() {
  const { register, handleSubmit, reset } = useForm<PetFormData>();
  const dispatch = useDispatch<AppDispatch>();
  const { users: owners, loading: ownersLoading, error: ownersError } = useSelector((state: RootState) => state.users);
  const { loading, error } = useSelector((state: RootState) => state.pets);

  useEffect(() => {
    dispatch(getAllOwners());
  }, [dispatch]);

  const onSubmit = async (data: PetFormData) => {
    try {
      await dispatch(createPet(data)).unwrap();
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
        {...register('age', { required: true, min: 0 })}
        placeholder="Edad"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <input
        type="text"
        {...register('breed', { required: true })}
        placeholder="Raza"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <select
        {...register('size', { required: true })}
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      >
        <option value="">Seleccionar tamaño</option>
        <option value="pequeño">Pequeño</option>
        <option value="mediano">Mediano</option>
        <option value="grande">Grande</option>
      </select>
      <select
        {...register('ownerId', { required: true })}
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      >
        <option value="">Seleccionar dueño</option>
        {ownersLoading && <option disabled>Cargando dueños...</option>}
        {ownersError && <option disabled>Error al cargar dueños</option>}
        {owners.map((owner) => (
          <option key={owner.id} value={owner.id}>
            {owner.name} {owner.lastname}
          </option>
        ))}
      </select>

      {loading && <p className="text-blue-600">Guardando...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition"
        disabled={loading}
      >
        Registrar Mascota
      </button>
    </form>
  );
}
