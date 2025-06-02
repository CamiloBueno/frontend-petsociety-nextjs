'use client';

import Link from 'next/link';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Sidebar() {
  const [role, setRole] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedRole = Cookies.get('role');
    setRole(storedRole ?? null);
  }, []);

  if (!role) return null;

  return (
    <aside className="w-60 h-full bg-gray-100 p-4 border-r">
      <h2 className="text-xl font-bold mb-4">Menú</h2>
      <nav className="flex flex-col space-y-2">
        {role === 'admin' && (
          <>
            <Link href="/dashboard/admin">Panel Admin</Link>
            <Link href="/dashboard/owners">Dueños</Link>
            <Link href="/dashboard/vets">Veterinarios</Link>
          </>
        )}

        {role === 'owner' && (
          <>
            <Link href="/dashboard/owners/pets">Mis Mascotas</Link>
            <Link href="/dashboard/owners/appointments">Mis Citas</Link>
          </>
        )}

        {role === 'vet' && (
          <>
            <Link href="/dashboard/vets/appointments">Citas Asignadas</Link>
            <Link href="/dashboard/vets/pets">Mascotas</Link>
            <Link href="/dashboard/vets/owners">Dueños</Link>
          </>
        )}

        <button
          onClick={() => {
            Cookies.remove('token');
            Cookies.remove('role');
            router.push('/login');
          }}
          className="mt-6 text-red-600"
        >
          Cerrar sesión
        </button>
      </nav>
    </aside>
  );
}
