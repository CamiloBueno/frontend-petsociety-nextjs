// src/app/(auth)/login/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import api from '@/lib/api';
import { Button } from '@/components/Button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Adjust the path if your backend prefix is different.
      // We are assuming a Nest controller at POST http://localhost:3000/api/auth/login
      const response = await api.post('/api/auth/login', {
        email,
        password,
      });

      const { token, user } = response.data;

      // Store the token and role in cookies
      Cookies.set('token', token, { expires: 1, path: '/' });
      const role = user.roles[0];
      Cookies.set('role', role, { expires: 1, path: '/' });

      // Redirect based on role (root‐level routes: /owners, /vets, /admin)
      if (role === 'owner') router.push('/owners');
      else if (role === 'vet') router.push('/vets');
      else if (role === 'admin') router.push('/admin');
    } catch (err: any) {
      console.error('Login failed:', err.response?.data || err.message);
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="bg-blue-400 text-white text-center py-4 rounded-t-xl text-xl font-semibold shadow-md">
          <span className="text-2xl">🐾</span> Veterinary Center
        </div>
        <div className="bg-white p-8 rounded-b-xl shadow-md space-y-4">
          <h1 className="text-xl font-bold text-center mb-4">Welcome Back</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm"
              required
            />
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
