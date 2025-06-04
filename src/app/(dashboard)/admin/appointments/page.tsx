'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Appointment } from '@/interfaces/appointments';
import Link from 'next/link';

export default function AppointmentsPage() {
  const [appointment, setAppoint] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const response = await api.get('/api/appointments');
        setAppoint(response.data);
      } catch (err) {
        setError('Error al cargar las citas');
      } finally {
        setLoading(false);
      }
    };

    fetchAppointment();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Lista de Citas</h1>

      <Link href="/admin/appointments/create" className="text-white">
        <button className="mb-4 px-4 py-2 bg-green-300 text-white rounded-lg hover:bg-blue-300 transition">
          Crear Nueva Cita
        </button>
      </Link>

      {loading && <p>Cargando citas...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <ul className="space-y-4">
          {appointment.map((appoint) => (
            <li
              key={appoint.id}
              className="p-4 border rounded-lg shadow-sm bg-gray-600 hover:shadow-md transition"
            >
              <Link href={`/admin/appointments/${appoint.id}`} className="block">
                <h2 className="text-xl font-semibold">{appoint.date instanceof Date? appoint.date.toLocaleDateString(): appoint.date}</h2>
                <p>Especie: {appoint.petId}</p>
                <p>Dueño: {appoint.doctorId}</p>

              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}