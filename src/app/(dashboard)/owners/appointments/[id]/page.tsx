import { Metadata } from 'next';
import AppointmentsDetailClient from '@/components/details/AppointmentDetailClient';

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
  return <AppointmentsDetailClient id={params.id} />;
}
