export const metadata = {
 title: 'PetSociety',
 description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam, error! Provident dicta voluptatem, accusantium placeat perspiciatis voluptatum ratione voluptas consectetur maxime quam quis? Dolores voluptatibus veniam natus, nemo veritatis voluptatum',
};
export default function MainLayout({
 children
}: {
 children: React.ReactNode;
}) {
  return (
    <>
      <div>{children}</div>
    </>
  );
}