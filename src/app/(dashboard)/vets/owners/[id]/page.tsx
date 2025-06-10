import { Metadata } from 'next';
import UserDetailClient from '@/components/details/UserDetailClient'; // asegúrate de que el path sea correcto

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = params;
  return {
    title: `${id} - Información del usuario`,
    description: `Detalle del usuario con ID ${id}`,
  };
}

export default async function Page({ params }: Props) {
  return <UserDetailClient id={params.id} />;
}
