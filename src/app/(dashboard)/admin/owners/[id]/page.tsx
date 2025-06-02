import { Metadata } from 'next';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try{
    const { id } = params;
    return {
      title: `${id} - Información del usuario`,
      description: `Detalle del usuario con ID ${id}`,
    };
  } catch (error) {
    return {
      title: 'Error',
      description: 'No se pudo generar la metadata para este usuario.',
    };
  }
}

export default async function Page({ params }: Props) {
  const id = params.id

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Detalle del Usuario</h1>
      <p className="text-lg">ID del usuario: {id}</p>
    </div>
  );
}
