'use client';
import { Providers } from '@/redux/provider';

export default function MainLayout({
 children
}: {
 children: React.ReactNode;
}) {
  return (
    <>
      <div><Providers>{children}</Providers></div>
    </>
  );
}