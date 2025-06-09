'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { getUserById, updateUser, deleteUser } from '@/feature/usersSlice';
import { User } from '@/interfaces/users';
import Link from 'next/link';

export default function UserDetailClient({ id }: { id: string }) {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { user: u, token, role} = useSelector((state: RootState) => state.auth);
  const theRole = (role === 'vet') ? 'vets' : (role === 'owner') ? 'owners' : 'admin';

  const { user, loading, error } = useSelector((state: RootState) => state.users);

  const [formUser, setFormUser] = useState<User | null>(null);

  useEffect(() => {
    dispatch(getUserById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (user) setFormUser(user);
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!formUser) return;
    const { name, value } = e.target;
    setFormUser({ ...formUser, [name]: value });
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (!formUser) return;
    setFormUser({ ...formUser, roles: [e.target.value] });
  };

  const handleUpdate = async () => {
    if (!formUser) return;
    try {
      await dispatch(updateUser({ id, data: formUser })).unwrap();
      alert('Usuario actualizado correctamente');
      router.push(`/${theRole}/owners`);
    } catch (err) {
      alert('No se pudo actualizar el usuario.');
      console.error(err);
    }
  };

  const handleDelete = async () => {
    const confirmed = confirm('¿Estás seguro de eliminar este usuario?');
    if (!confirmed) return;
    try {
      await dispatch(deleteUser(id)).unwrap();
      alert('Usuario eliminado correctamente');
      router.push(`/${theRole}/owners`);
    } catch (err) {
      alert('No se pudo eliminar el usuario.');
      console.error(err);
    }
  };

  if (loading) return <p className="p-8">Cargando...</p>;
  if (error || !formUser) return <p className="p-8 text-red-500">Error al cargar el usuario</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Editar Usuario</h1>
      <Link href={`/${theRole}/owners`} className="text-blue-600 hover:underline text-sm mt-2 inline-block">
            ← Volver a la lista de usuarios
      </Link>
      <div className="space-y-4">
        <input
          type="text"
          name="name"
          value={formUser.name}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Nombre"
        />
        <input
          type="text"
          name="lastname"
          value={formUser.lastname}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Apellido"
        />
        <input
          type="email"
          name="email"
          value={formUser.email}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Correo"
        />
        <input
          type="text"
          name="address"
          value={formUser.address}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Dirección"
        />
        <input
          type="text"
          name="phone"
          value={formUser.phone}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Teléfono"
        />
        <select
          name="roles"
          value={formUser.roles[0] || ''}
          onChange={handleRoleChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
        >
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
        {theRole === 'admin' && (
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-white"
        >
          Eliminar
        </button>
        )}
      </div>
    </div>
  );
}
