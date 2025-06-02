'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    const role = Cookies.get('role');
    if (role !== 'admin') {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">Admin Page</h1>
    </div>
  );
}
