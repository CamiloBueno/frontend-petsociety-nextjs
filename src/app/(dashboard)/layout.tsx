'use client';

import Sidebar from '@/components/Sidebar';
import { Providers } from '@/redux/provider';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-white">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6">
        <Providers>
          {children}
        </Providers>
      </main>
    </div>
  );
}
