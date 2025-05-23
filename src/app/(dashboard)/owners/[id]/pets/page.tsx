import { Metadata } from "next";

interface Props{
    params: {
        id: string
    }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { id } = params;
    return {
      title: `# ${id} - owner detail`,
    };
  } catch (error) {
    return {
      title: `Error owner`,
    };
  }
}


export default async function PetsPage({params}: Props) {

  const id = parseInt(params.id)

  //const id2 = await fetch("http://10.10.1.1");

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <h1> Owner`s pets detail {params.id}</h1>
    </div>
  );
}