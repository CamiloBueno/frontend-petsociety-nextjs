'use client';

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAppointmentsByOwnerId } from '@/feature/appointmentsSlice';
import { RootState, AppDispatch } from '@/store/store';
import Link from 'next/link';
import { RequireAuth } from '@/components/RequireAuth';

export default function AppointmentsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const id = user?.id || '';
  const { appointments, loading, error } = useSelector((state: RootState) => state.appointments);

  useEffect(() => {
    dispatch(getAppointmentsByOwnerId(id));
  }, [dispatch]);

  return (
    <RequireAuth allowedRoles={['owner']}>
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Lista de Citas</h1>

      <Link href="/owners/appointments/create" className="text-white">
        <button className="mb-4 px-4 py-2 bg-green-300 text-white rounded-lg hover:bg-blue-300 transition">
          Crear Nueva Cita
        </button>
      </Link>

      {loading && <p>Cargando citas...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <ul className="space-y-4">
          {appointments.map((appoint) => (
            <li
              key={appoint.id}
              className="p-4 border rounded-lg shadow-sm bg-gray-600 hover:shadow-md transition"
            >
              <Link href={`/owners/appointments/${appoint.id}`} className="block">
                <h2 className="text-xl font-semibold">
                  {appoint.date instanceof Date
                    ? appoint.date.toLocaleDateString()
                    : appoint.date}
                </h2>
                <p>Mascota: {appoint.petId}</p>
                <p>Doctor: {appoint.doctorId}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
    </RequireAuth>
  );
}