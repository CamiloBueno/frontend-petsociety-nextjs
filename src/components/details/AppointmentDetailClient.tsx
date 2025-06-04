// app/admin/appointments/[id]/AppointmentDetailClient.tsx
'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Appointment } from '@/interfaces/appointments';
import { User } from '@/interfaces/users';
import { Pet } from '@/interfaces/pets';
import { useRouter } from 'next/navigation';

export default function AppointmentDetailClient({ id }: { id: string }) {
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [owners, setOwners] = useState<User[]>([]);
  const [doctors, setDoctors] = useState<User[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appointmentRes, ownersRes, doctorsRes] = await Promise.all([
          api.get(`/api/appointments/${id}`),
          api.get('/api/users/user/owner'),
          api.get('/api/users/user/vet'),
        ]);

        setAppointment(appointmentRes.data);
        setOwners(ownersRes.data);
        setDoctors(doctorsRes.data);

        if (appointmentRes.data.ownerId) {
          const petsRes = await api.get(`/api/pets/owner/${appointmentRes.data.ownerId}`);
          setPets(petsRes.data);
        }
      } catch (err) {
        setError('Error al cargar la información de la cita');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!appointment) return;
    const { name, value } = e.target;
    setAppointment({ ...appointment, [name]: value });
  };

  const handleOwnerChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const ownerId = e.target.value;
    if (!appointment) return;

    setAppointment({ ...appointment, ownerId, petId: '' });

    if (ownerId) {
      try {
        const petsRes = await api.get(`/api/pets/owner/${ownerId}`);
        setPets(petsRes.data);
      } catch (err) {
        setPets([]);
      }
    } else {
      setPets([]);
    }
  };

  const handleDelete = async () => {
    const confirmed = confirm('¿Estás seguro de eliminar esta cita?');
    if (!confirmed) return;

    try {
      await api.delete(`/api/appointments/${id}`);
      alert('Cita eliminada correctamente');
      router.push('/admin/appointments');
    } catch (err) {
      alert('No se pudo eliminar la cita.');
    }
  };

  const handleUpdate = async () => {
    try {
      await api.patch(`/api/appointments/${id}`, appointment);
      alert('Cita actualizada correctamente');
      router.push('/admin/appointments');
    } catch (err) {
      alert('No se pudo actualizar la cita.');
    }
  };

  if (loading) return <p className="p-8">Cargando...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Editar Cita</h1>
      {appointment && (
        <>
          <div className="space-y-4">
            <input
              type="date"
              name="date"
              value={appointment.date instanceof Date? appointment.date.toLocaleDateString(): appointment.date}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
            />

            <input
              type="time"
              name="time"
              value={appointment.time}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
            />

            <select
              name="ownerId"
              value={appointment.ownerId}
              onChange={handleOwnerChange}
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
              value={appointment.petId}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
            >
              <option value="">Seleccione una mascota</option>
              {pets.map((pet) => (
                <option key={pet.id} value={pet.id}>
                  {pet.name}
                </option>
              ))}
            </select>

            <select
              name="doctorId"
              value={appointment.doctorId}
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
            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-white"
            >
              Eliminar
            </button>
          </div>
        </>
      )}
    </div>
  );
}
