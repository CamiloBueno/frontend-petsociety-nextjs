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
    <aside className="w-60 h-full bg-gray-400 p-4 border-r">
      <h2 className="text-xl font-bold mb-4">Menú</h2>
      <nav className="flex flex-col space-y-2">
        {role === 'admin' && (
          <>
            <Link href="/admin">Panel Inicial</Link>
            <Link href="/admin/appointments">Citas</Link>
            <Link href="/admin/owners">Users</Link>
            <Link href="/admin/pets">Mascotas</Link>
          </>
        )}

        {role === 'owner' && (
          <>
            <Link href="/owners/pets">Mis Mascotas</Link>
            <Link href="/owners/appointments">Mis Citas</Link>
          </>
        )}

        {role === 'vet' && (
          <>
            <Link href="/vets/appointments">Citas Asignadas</Link>
            <Link href="/vets/pets">Mascotas</Link>
            <Link href="/vets/owners">Dueños</Link>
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
