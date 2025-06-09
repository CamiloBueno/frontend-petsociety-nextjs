'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { getAppointmentById, updateAppointment, deleteAppointment } from '@/feature/appointmentsSlice';
import { getAllOwners, getAllUsers } from '@/feature/usersSlice';
import { getAllPets } from '@/feature/petsSlice';
import { RootState, AppDispatch } from '@/store/store';
import Link from 'next/link';

export default function AppointmentDetailClient({ id }: { id: string }) {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { user: u, token, role} = useSelector((state: RootState) => state.auth);
  const theRole = (role === 'vet') ? 'vets' : (role === 'owner') ? 'owners' : 'admin';
  
  const { appointment, loading, error } = useSelector((state: RootState) => state.appointments);
  const allUsers = useSelector((state: RootState) => state.users.users);

  const owners = allUsers.filter(u => u.roles?.includes('owner'));
  const doctors = allUsers.filter(u => u.roles?.includes('vet'));
  const { pets } = useSelector((state: RootState) => state.pets);

  const [formAppointment, setFormAppointment] = useState<any>(null);

  useEffect(() => {
    dispatch(getAppointmentById(id));
    dispatch(getAllOwners());
    dispatch(getAllUsers());
    dispatch(getAllPets());
  }, [dispatch, id]);

  useEffect(() => {
    if (appointment) {
      const dateObj = appointment.date ? new Date(appointment.date) : null;
      setFormAppointment({
        ...appointment,
        date: dateObj ? dateObj.toISOString().slice(0, 10) : '',
        time: dateObj
          ? dateObj.toLocaleTimeString('en-GB', { hour12: false }).slice(0, 5)
          : '',
      });
    }
  }, [appointment]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!formAppointment) return;
    const { name, value } = e.target;
    setFormAppointment({ ...formAppointment, [name]: value });
  };

  // Mascotas filtradas por dueño seleccionado
  const filteredPets = pets.filter((pet) => pet.ownerId === formAppointment?.ownerId);

  // Limpia la mascota si el dueño cambia
  useEffect(() => {
    if (formAppointment) {
      setFormAppointment((prev: any) => ({ ...prev, petId: '' }));
    }
  }, [formAppointment?.ownerId]);

  const handleUpdate = async () => {
    if (!formAppointment) return;
    try {
      const appointmentData = {
        ...formAppointment,
        date: new Date(`${formAppointment.date}T${formAppointment.time}`),
      };
      await dispatch(updateAppointment({ id, data: appointmentData })).unwrap();
      alert('Cita actualizada correctamente');
      router.push(`/${theRole}/appointments`);
    } catch (err) {
      alert('No se pudo actualizar la cita.');
    }
  };

  const handleDelete = async () => {
    const confirmed = confirm('¿Estás seguro de eliminar esta cita?');
    if (!confirmed) return;
    try {
      await dispatch(deleteAppointment(id)).unwrap();
      alert('Cita eliminada correctamente');
      router.push(`/${theRole}/appointments`);
    } catch (err) {
      alert('No se pudo eliminar la cita.');
    }
  };

  if (loading || !formAppointment) return <p className="p-8">Cargando...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Editar Cita</h1>
      <Link href={`/${theRole}/appointments`} className="text-blue-600 hover:underline text-sm mt-2 inline-block">
            ← Volver a la lista de citas
          </Link>
      <div className="space-y-4">
        <input
          type="date"
          name="date"
          value={formAppointment.date}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
        />
        <input
          type="time"
          name="time"
          value={formAppointment.time}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
        />

        <select
          name="ownerId"
          value={formAppointment.ownerId}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
        >
          <option value="">Seleccione un dueño</option>
          {owners.map((owner) => (
            <option key={owner.id} value={owner.id}>
              {owner.name} {owner.lastname}
            </option>
          ))}
        </select>

        <select
          name="petId"
          value={formAppointment.petId}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          disabled={!formAppointment.ownerId}
        >
          <option value="">Seleccione una mascota</option>
          {filteredPets.map((pet) => (
            <option key={pet.id} value={pet.id}>
              {pet.name}
            </option>
          ))}
        </select>

        <select
          name="doctorId"
          value={formAppointment.doctorId}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
        >
          <option value="">Seleccione un veterinario</option>
          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>
              {doctor.name} {doctor.lastname}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          onClick={handleUpdate}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white"
        >
          Actualizar
        </button>
        {          role === 'admin' && (
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-white"
        >
          Eliminar
        </button>
        )}
      </div>
    </div>
  );
}
