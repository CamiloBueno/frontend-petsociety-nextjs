'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';

export default function OwnerPage() {
  const router = useRouter();

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
      <div className="flex space-x-6">
        <Button
          onClick={() => router.push('/owners/pets')}
          className="px-10 py-6 text-xl rounded-2xl"
        >
          Mascotas
        </Button>
        <Button
          onClick={() => router.push('/owners/appointments')}
          className="px-10 py-6 text-xl rounded-2xl"
        >
          Citas
        </Button>
      </div>
    </div>
  );
}
