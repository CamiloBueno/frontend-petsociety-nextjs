'use client';

import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

interface AppointmentFormData {
  date: string;
  time: string;
  doctorId: string;
  petId: string;
  ownerId: string;
}

interface User {
  id: string;
  name: string;
  lastname: string;
}

interface Pet {
  id: string;
  name: string;
}

export default function AppointmentForm() {
  const { register, handleSubmit, watch, reset } = useForm<AppointmentFormData>();
  const [owners, setOwners] = useState<User[]>([]);
  const [vets, setVets] = useState<User[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);

  const selectedOwnerId = watch('ownerId');

  useEffect(() => {
    const fetchOwnersAndVets = async () => {
      try {
        const [ownersRes, vetsRes] = await Promise.all([
          api.get('/api/users/user/owner'),
          api.get('/api/users/user/vet'),
        ]);
        setOwners(ownersRes.data);
        setVets(vetsRes.data);
      } catch (err) {
        console.error('Error al cargar dueños o veterinarios', err);
      }
    };

    fetchOwnersAndVets();
  }, []);

  useEffect(() => {
    if (!selectedOwnerId) return;

    const fetchPets = async () => {
      try {
        const res = await api.get(`/api/pets/owner/${selectedOwnerId}`);
        setPets(res.data);
      } catch (err) {
        console.error('Error al cargar mascotas del dueño', err);
        setPets([]);
      }
    };

    fetchPets();
  }, [selectedOwnerId]);

  const onSubmit = async (data: AppointmentFormData) => {
    try {
      await api.post('/api/appointments', data);
      alert('Cita registrada con éxito');
      reset();
      setPets([]);
    } catch (err) {
      alert('Error al registrar la cita');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">
      <input
        type="date"
        {...register('date', { required: true })}
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <input
        type="time"
        {...register('time', { required: true })}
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

      <select
        {...register('petId', { required: true })}
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
        disabled={!selectedOwnerId || pets.length === 0}
      >
        <option value="">Seleccionar mascota</option>
        {pets.map((pet) => (
          <option key={pet.id} value={pet.id}>
            {pet.name}
          </option>
        ))}
      </select>

      <select
        {...register('doctorId', { required: true })}
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      >
        <option value="">Seleccionar veterinario</option>
        {vets.map((vet) => (
          <option key={vet.id} value={vet.id}>
            {vet.name} {vet.lastname}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        Registrar Cita
      </button>
    </form>
  );
}
