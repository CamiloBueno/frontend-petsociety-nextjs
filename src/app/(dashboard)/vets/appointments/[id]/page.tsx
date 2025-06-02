'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { Appointment } from '@/interfaces/appointments';

export default function AppointmentDetailPage() {
  const { id } = useParams();
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const response = await api.get(`/appointments/${id}`);
        setAppointment(response.data);
      } catch (err) {
        setError('No se pudo cargar la información de la cita.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchAppointment();
  }, [id]);

  return (
    <div className="p-8">
      {loading && <p>Cargando información de la cita...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {appointment && (
        <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg">
          <h1 className="text-3xl font-bold mb-4">
            Cita con ID: {appointment.id}
          </h1>
          <p>Doctor: {appointment.doctorId}</p>
          <p>Paciente: {appointment.petId}</p>
          <p>
            Fecha:{' '}
            {appointment.date instanceof Date
              ? appointment.date.toLocaleDateString()
              : appointment.date}
          </p>
          <p>Hora: {appointment.time}</p>
        </div>
      )}
    </div>
  );
}
