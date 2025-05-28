'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { Appointment } from '@/interfaces/appointments';

export default function AppointmentDetailPage() {
  const { id } = useParams();
  const [appointment, setAppoint] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await api.get(`/appointments/${id}`);
        setAppoint(response.data);
      } catch (err) {
        setError('No se pudo cargar la información de la cita.');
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

      {appointment && (
        <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg">
            <h1 className="text-3xl font-bold mb-4">{appointment.doctorId}</h1>
            <p>Paciente: {appointment.petId}</p>
            <p>Fecha: {appointment.date instanceof Date ? appointment.date.toLocaleDateString() : appointment.date}</p>
            <p>hora: {appointment.time}</p>
          {/* Puedes agregar más detalles aquí */}
        </div>
      )}
    </div>
  );
}
