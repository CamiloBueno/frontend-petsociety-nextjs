'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/interfaces/users';
import {
  useGetUserByIdQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
} from '@/services/user.service';

export default function UserDetailClient({ id }: { id: string }) {
  const router = useRouter();
  const { data: userData, isLoading, isError } = useGetUserByIdQuery({id});
  const [updateUser] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (userData) {
      setUser(userData);
    }
  }, [userData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleUpdate = async () => {
    if (!user) return;
    try {
      await updateUser({ id, data: user }).unwrap();
      alert('Usuario actualizado correctamente');
      router.push('/admin/owners');
    } catch (err) {
      alert('No se pudo actualizar el usuario.');
      console.error(err);
    }
  };

  const handleDelete = async () => {
    const confirmed = confirm('¿Estás seguro de eliminar este usuario?');
    if (!confirmed) return;

    try {
      await deleteUser(id).unwrap();
      alert('Usuario eliminado correctamente');
      router.push('/admin/owners');
    } catch (err) {
      alert('No se pudo eliminar el usuario.');
      console.error(err);
    }
  };

  if (isLoading) return <p className="p-8">Cargando...</p>;
  if (isError || !user) return <p className="p-8 text-red-500">Error al cargar el usuario</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Editar Usuario</h1>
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
        <select
          name="roles"
          value={user.roles[0]} // asumimos un solo rol
          onChange={(e) =>
            setUser({
              ...user,
              roles: [e.target.value], // actualizamos con un solo rol
            })
          }
          className="w-full border border-gray-300 p-2 rounded text-black">
          <option value="">Selecciona un rol</option>
          <option value="owner">Dueño de mascotas</option>
          <option value="vet">Veterinario</option>
          <option value="admin">Administrador</option>
        </select>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          onClick={handleUpdate}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white"
        >
          Actualizar
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-white"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
