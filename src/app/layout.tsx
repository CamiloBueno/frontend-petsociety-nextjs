// src/app/layout.tsx
import './globals.css'; // if you have a global CSS file
import { ReactNode } from 'react';

export const metadata = {
  title: 'PetSociety',
  description: 'Your PetSociety Frontend',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* You can put global <meta> or <link> tags here if needed */}
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
