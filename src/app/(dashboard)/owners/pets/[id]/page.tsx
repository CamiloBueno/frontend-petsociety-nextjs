import { Metadata } from 'next';
import PetDetailClient from '@/components/details/PetDetailClient'; 

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = params;
  return {
    title: `${id} - Información del Mascota`,
    description: `Detalle del Mascota con ID ${id}`,
  };
}

export default async function Page({ params }: Props) {
  return <PetDetailClient id={params.id} />;
}