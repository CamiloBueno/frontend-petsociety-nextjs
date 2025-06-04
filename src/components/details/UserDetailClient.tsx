'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { User } from '@/interfaces/users';
import { useRouter } from 'next/navigation';

export default function UserDetailClient({ id }: { id: string }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get(`/api/users/${id}`);
        setUser(response.data);
      } catch (err) {
        setError('Error al cargar el usuario');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleDelete = async () => {
    const confirmed = confirm('¿Estás seguro de eliminar este usuario?');
    if (!confirmed) return;

    try {
      await api.delete(`/api/users/${id}`);
      alert('Usuario eliminado correctamente');
      router.push('/(dashboard)/admin/owners');
    } catch (err) {
      alert('No se pudo eliminar el usuario.');
    }
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/api/users/${id}`, user);
      alert('Usuario actualizado correctamente');
      router.push('/(dashboard)/admin/owners');
    } catch (err) {
      alert('No se pudo actualizar el usuario.');
    }
  };

  if (loading) return <p className="p-8">Cargando...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Editar Usuario</h1>
      {user && (
        <>
          <div className="space-y-4">
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Nombre"
            />
            <input
              type="text"
              name="lastname"
              value={user.lastname}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Apellido"
            />
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Correo"
            />
            <input
              type="text"
              name="address"
              value={user.address}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Dirección"
            />
            <input
              type="text"
              name="phone"
              value={user.phone}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Teléfono"
            />
            <input
              type="text"
              name="roles"
              value={user.roles.join(', ')} 
              onChange={(e) => setUser({ ...user, roles: e.target.value.split(',').map(r => r.trim()) })}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Roles (separados por coma)"
            />
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={handleUpdate}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-black"
            >
              Actualizar
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-black"
            >
              Eliminar
            </button>
          </div>
        </>
      )}
    </div>
  );
}
