'use client';

import { useForm } from 'react-hook-form';
import { User } from '@/interfaces/users';
import {
  useCreateUserMutation,
  useUpdateUserMutation,
} from '@/services/user.service';
import React from 'react';

type UserFormData = Omit<User, 'id'>;

type Props = {
  user?: User; // Si se pasa, se trata de edición
};

export default function UserForm({ user }: Props) {
  const { register, handleSubmit, reset, setValue } = useForm<UserFormData>();
  const [createUser] = useCreateUserMutation();
  const [updateUser] = useUpdateUserMutation();

  // Si se está editando, rellenar los campos al cargar el componente
  React.useEffect(() => {
    if (user) {
      setValue('name', user.name);
      setValue('lastname', user.lastname);
      setValue('email', user.email);
      setValue('address', user.address);
      setValue('phone', user.phone);
      setValue('roles', user.roles);
      // No se recomienda llenar el campo de password en edición
    }
  }, [user, setValue]);

  const onSubmit = async (data: UserFormData) => {
    try {
      if (user) {
        await updateUser({ id: user.id, data }).unwrap();
        alert('Usuario actualizado con éxito');
      } else {
        await createUser(data).unwrap();
        alert('Usuario creado con éxito');
      }
      reset();
    } catch (err) {
      console.error(err);
      alert('Error al guardar el usuario');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">
      <input
        type="text"
        {...register('name', { required: true })}
        placeholder="Nombre"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <input
        type="text"
        {...register('lastname', { required: true })}
        placeholder="Apellido"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <input
        type="email"
        {...register('email', { required: true })}
        placeholder="Correo electrónico"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <input
        type="text"
        {...register('address', { required: true })}
        placeholder="Dirección"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <input
        type="text"
        {...register('phone', { required: true })}
        placeholder="Teléfono"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <select
        multiple
        {...register('roles', { required: true })}
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      >
        <option value="admin">Admin</option>
        <option value="owner">Dueño</option>
        <option value="vet">Veterinario</option>
      </select>

      {!user && (
        <input
          type="password"
          {...register('password', { required: true })}
          placeholder="Contraseña"
          className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
        />
      )}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        {user ? 'Actualizar Usuario' : 'Registrar Usuario'}
      </button>
    </form>
  );
}
