'use client';

import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Appointment } from '@/interfaces/appointments';

export default function AppointmentsPage() {
  const [appointment, setAppoint] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await api.get('/api/appointments');
        setAppoint(response.data);
      } catch (err) {
        setError('Error al cargar las citas');
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Lista de Citas</h1>

      {loading && <p>Cargando citas...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <ul className="space-y-4">
          {appointment.map((appoint) => (
            <li
              key={appoint.id}
              className="p-4 border rounded-lg shadow-sm bg-gray-600 hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold">{appoint.doctorId}</h2>
              <p>Paciente: {appoint.petId}</p>
              <p>Fecha: {appoint.date instanceof Date ? appoint.date.toLocaleDateString() : appoint.date}</p>
              <p>hora: {appoint.time}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}