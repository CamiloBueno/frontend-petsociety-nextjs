'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import { getPetById, updatePet, deletePet } from '@/feature/petsSlice';
import { getAllOwners } from '@/feature/usersSlice';
import Link from 'next/link';
import { Pet } from '@/interfaces/pets';
import { User } from '@/interfaces/users';

export default function PetDetailClient({ id }: { id: string }) {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { user: u, token, role} = useSelector((state: RootState) => state.auth);
  const theRole = (role === 'vet') ? 'vets' : (role === 'owner') ? 'owners' : 'admin';

  const { pet, loading, error } = useSelector((state: RootState) => state.pets);
  const { users: owners, loading: ownersLoading, error: ownersError } = useSelector((state: RootState) => state.users);

  const [formPet, setFormPet] = useState<Pet | null>(null);

  useEffect(() => {
    dispatch(getPetById(id));
    dispatch(getAllOwners());
  }, [dispatch, id]);

  useEffect(() => {
    if (pet) setFormPet(pet);
  }, [pet]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!formPet) return;
    const { name, value } = e.target;
    setFormPet({ ...formPet, [name]: value });
  };

  const handleUpdate = async () => {
    if (!formPet) return;
    try {
      const { id: _id, ...petData } = formPet;
      await dispatch(updatePet({ id, data: petData })).unwrap();
      alert('Mascota actualizada correctamente');
      router.push(`/${theRole}/pets`);
    } catch (err) {
      alert('No se pudo actualizar la mascota.');
    }
  };

  const handleDelete = async () => {
    const confirmed = confirm('¿Estás seguro de eliminar esta mascota?');
    if (!confirmed) return;
    try {
      await dispatch(deletePet(id)).unwrap();
      alert('Mascota eliminada correctamente');
      router.push(`/${theRole}/pets`);
    } catch (err) {
      alert('No se pudo eliminar la mascota.');
    }
  };

  if (loading || ownersLoading) return <p className="p-8">Cargando...</p>;
  if (error || !formPet) return <p className="p-8 text-red-500">Error al cargar la mascota</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Editar Mascota</h1>
      <Link href={`/${theRole}/pets`} className="text-blue-600 hover:underline text-sm mt-2 inline-block">
        ← Volver a la lista de mascotas
      </Link>
      <div className="space-y-4">
        <input
          type="text"
          name="name"
          value={formPet.name}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Nombre"
        />
        <input
          type="text"
          name="species"
          value={formPet.species}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Especie"
        />
        <input
          type="text"
          name="breed"
          value={formPet.breed}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Raza"
        />
        <select
          name="size"
          value={formPet.size}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
        >
          <option value="">Seleccione tamaño</option>
          <option value="pequeño">Pequeño</option>
          <option value="mediano">Mediano</option>
          <option value="grande">Grande</option>
        </select>
        <input
          type="number"
          name="age"
          value={formPet.age}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
          placeholder="Edad"
        />
        <select
          name="ownerId"
          value={formPet.ownerId}
          onChange={handleInputChange}
          className="w-full border border-gray-300 p-2 rounded text-black"
        >
          <option value="">Seleccionar dueño</option>
          {ownersLoading && <option disabled>Cargando dueños...</option>}
          {ownersError && <option disabled>Error al cargar dueños</option>}
          {owners.map((owner) => (
          <option key={owner.id} value={owner.id}>
            {owner.name} {owner.lastname}
          </option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex gap-4">
        {(theRole === 'admin' || theRole === 'vets') && (
        <button
          onClick={handleUpdate}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white"
        >
          Actualizar
        </button>
        )}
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
