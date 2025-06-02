'use client';

import { useForm } from 'react-hook-form';
import { User} from '@/interfaces/users';
import api from '@/lib/api';

type UserFormData = Omit<User, 'id'>;

export default function UserForm() {
  const { register, handleSubmit, reset } = useForm<UserFormData>();

  const onSubmit = (data: UserFormData) => {

    let result = api.post('/api/users',data);

    reset();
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

      <input
        type="password"
        {...register('password', { required: true })}
        placeholder="Contraseña"
        className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        Registrar Usuario
      </button>
    </form>
  );
}
