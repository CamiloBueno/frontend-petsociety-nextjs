'use client';

import PetForm from '@/components/forms/NewPetForm';
import { RequireAuth } from '@/components/RequireAuth';
import Link from 'next/link';

export default function CreatePetPage() {
  return (
    <RequireAuth allowedRoles={['vet']}>
    <div className="min-h-screen bg-white px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Crear Nuevo Mascota</h1>
          <p className="text-gray-600 mt-1">Llena los campos para registrar un nuevo Mascota.</p>
          <Link href="/vets/pets" className="text-blue-600 hover:underline text-sm mt-2 inline-block">
            ← Volver a la lista de Mascotas
          </Link>
        </div>

        <PetForm />
      </div>
    </div>
    </RequireAuth>
  );
}
