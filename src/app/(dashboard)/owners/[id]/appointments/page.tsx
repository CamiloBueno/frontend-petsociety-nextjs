import { Metadata } from "next";

interface Props {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { id } = params;
    return {
      title: `# ${id} - owner appointment detail`,
    };
  } catch (error) {
    return {
      title: `Error owner`,
    };
  }
}

export default async function AppointmentsPage({ params }: Props) {
  const id = parseInt(params.id);

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <h1>Owner&apos;s appointment detail: {params.id}</h1>
    </div>
  );
}
