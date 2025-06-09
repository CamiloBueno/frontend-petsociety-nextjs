'use client';

import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllOwners, getAllUsers } from '@/feature/usersSlice';
import { getAllPets } from '@/feature/petsSlice';
import { createAppointment } from '@/feature/appointmentsSlice';
import { AppDispatch, RootState } from '@/store/store';

interface AppointmentFormData {
  date: string;
  time: string;
  doctorId: string;
  petId: string;
  ownerId: string;
}

export default function NewAppointmentForm() {
  const { register, handleSubmit, reset, watch, setValue } = useForm<AppointmentFormData>();
  const dispatch = useDispatch<AppDispatch>();

  // Trae todos los usuarios y filtra por rol
  const allUsers = useSelector((state: RootState) => state.users.users);
  const owners = allUsers.filter(u => u.roles?.includes('owner'));
  const doctors = allUsers.filter(u => u.roles?.includes('vet'));

  const { pets } = useSelector((state: RootState) => state.pets);
  const { loading, error } = useSelector((state: RootState) => state.appointments);

  const selectedOwnerId = watch('ownerId');

  useEffect(() => {
    dispatch(getAllUsers());
    dispatch(getAllPets());
  }, [dispatch]);

  const filteredPets = pets.filter((pet) => pet.ownerId === selectedOwnerId);

  useEffect(() => {
    setValue('petId', '');
  }, [selectedOwnerId, setValue]);

  const onSubmit = async (data: AppointmentFormData) => {
    try {
      const appointmentData = {
        ...data,
        date: new Date(`${data.date}T${data.time}`),
      };
      await dispatch(createAppointment(appointmentData)).unwrap();
      alert('Cita registrada con éxito');
      reset();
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
        disabled={!selectedOwnerId}
      >
        <option value="">Seleccionar mascota</option>
        {filteredPets.map((pet) => (
          <option key={pet.id} value={pet.id}>
            {pet.name}
          </option>
        ))}
      </select>

      <select
        {...register('doctorId', { required: true })}
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      >
        <option value="">Seleccionar doctor</option>
        {doctors.map((doctor) => (
          <option key={doctor.id} value={doctor.id}>
            {doctor.name} {doctor.lastname}
          </option>
        ))}
      </select>

      {loading && <p className="text-blue-600">Guardando...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
        disabled={loading}
      >
        Registrar Cita
      </button>
    </form>
  );
}
