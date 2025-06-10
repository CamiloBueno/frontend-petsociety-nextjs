'use client';

import AppointmentForm from '@/components/forms/NewAppointmentForm';
import { RequireAuth } from '@/components/RequireAuth';
import Link from 'next/link';

export default function CreateAppointmentsPage() {
  return (
    <RequireAuth allowedRoles={['owner']}>
    <div className="min-h-screen bg-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Crear Nueva Cita</h1>
          <p className="text-gray-600 mt-1">Llena los campos para registrar una nueva cita.</p>
          <Link href="/owners/appointments" className="text-blue-600 hover:underline text-sm mt-2 inline-block">
            ← Volver a la lista de Citas
          </Link>
        </div>

        <AppointmentForm />
      </div>
    </div>
    </RequireAuth>
  );
}
