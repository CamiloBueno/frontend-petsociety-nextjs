'use client';

import { useForm } from 'react-hook-form';
import { User } from '@/interfaces/users';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createUser } from '@/feature/usersSlice';
import { AppDispatch, RootState } from '@/store/store';

type UserFormData = Omit<User, 'id'>;

type Props = {
  user?: User;
};

export default function NewUserForm({ user }: Props) {
  const { register, handleSubmit, reset, setValue } = useForm<UserFormData>();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.users);

  React.useEffect(() => {
    if (user) {
      setValue('name', user.name);
      setValue('lastname', user.lastname);
      setValue('email', user.email);
      setValue('address', user.address);
      setValue('phone', user.phone);
      setValue('roles', user.roles);
    }
  }, [user, setValue]);

  const onSubmit = async (data: UserFormData) => {
    try {
      await dispatch(createUser(data)).unwrap();
      alert('Usuario creado con éxito');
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

      {loading && <p className="text-blue-600">Guardando...</p>}
      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
        disabled={loading}
      >
        {user ? 'Actualizar Usuario' : 'Registrar Usuario'}
      </button>
    </form>
  );
}
