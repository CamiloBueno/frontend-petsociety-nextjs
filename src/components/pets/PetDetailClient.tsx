'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Pet } from '@/interfaces/pets';
import { User } from '@/interfaces/users';
import { useRouter } from 'next/navigation';

export default function PetDetailClient({ id }: { id: string }) {
  const [pet, setPet] = useState<Pet | null>(null);
  const [owners, setOwners] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [petRes, ownersRes] = await Promise.all([
          api.get(`/api/pets/${id}`),
          api.get('/api/users/user/owner'),
        ]);

        setPet(petRes.data);
        setOwners(ownersRes.data);
      } catch (err) {
        setError('Error al cargar la información');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!pet) return;
    const { name, value } = e.target;
    setPet({ ...pet, [name]: name === 'age' ? Number(value) : value });
  };

  const handleDelete = async () => {
    const confirmed = confirm('¿Estás seguro de eliminar esta mascota?');
    if (!confirmed) return;

    try {
      await api.delete(`/api/pets/${id}`);
      alert('Mascota eliminada correctamente');
      router.push('/admin/pets'); // Ajusta esta ruta si es diferente
    } catch (err) {
      alert('No se pudo eliminar la mascota.');
    }
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/api/pets/${id}`, pet);
      alert('Mascota actualizada correctamente');
      router.push('/admin/pets');
    } catch (err) {
      alert('No se pudo actualizar la mascota.');
    }
  };

  if (loading) return <p className="p-8">Cargando...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Editar Mascota</h1>
      {pet && (
        <>
          <div className="space-y-4">
            <input
              type="text"
              name="name"
              value={pet.name}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Nombre"
            />
            <input
              type="text"
              name="species"
              value={pet.species}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Especie"
            />
            <input
              type="text"
              name="breed"
              value={pet.breed}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Raza"
            />
            <input
              type="text"
              name="size"
              value={pet.size}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Tamaño"
            />
            <input
              type="number"
              name="age"
              value={pet.age}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
              placeholder="Edad"
            />

            <select
              name="ownerId"
              value={pet.ownerId}
              onChange={handleInputChange}
              className="w-full border border-gray-300 p-2 rounded text-black"
            >
              <option value="">Seleccione un dueño</option>
              {owners.map((owner) => (
                <option key={owner.id} value={owner.id}>
                  {owner.name} {owner.lastname}
                </option>
              ))}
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
        </>
      )}
    </div>
  );
}
