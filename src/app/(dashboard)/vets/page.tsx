'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';
import { RequireAuth } from '@/components/RequireAuth';

export default function VetPage() {
  const router = useRouter();

  return (
    <RequireAuth allowedRoles={['vet']}>
    <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
      <div className="flex space-x-6">
        <Button
          onClick={() => router.push('/vets/pets')}
          className="px-10 py-6 text-xl rounded-2xl"
        >
          Mascotas
        </Button>
        <Button
          onClick={() => router.push('/vets/appointments')}
          className="px-10 py-6 text-xl rounded-2xl"
        >
          Citas
        </Button>
        <Button
          onClick={() => router.push('/vets/owners')}
          className="px-10 py-6 text-xl rounded-2xl"
        >
          Dueños de mascotas
        </Button>
      </div>
    </div>
    </RequireAuth>
  );
}
