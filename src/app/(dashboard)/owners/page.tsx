'use client';

import React from 'react';
import Link from 'next/link';

export default function OwnerDashboard() {
  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Bienvenido al Panel de Dueños</h1>
      <div className="flex flex-col space-y-2">
        <Link href="/owners/pets" className="text-blue-600">
          Ver Mis Mascotas
        </Link>
        <Link href="/owners/appointments" className="text-blue-600">
          Ver Mis Citas
        </Link>
      </div>
    </div>
  );
}
