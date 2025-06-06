// src/app/(auth)/login/page.tsx
'use client';

import { useDispatch, useSelector } from 'react-redux';
import { login } from '@/store/authSlice';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import api from '@/lib/api';
import { Button } from '@/components/Button';
import type { AppDispatch } from '@/store/store';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, loading, error } = useSelector((state: any) => state.auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login({ email, password })).
      then((result) => {
        if (result.payload !== null) {
          const { token, role, id } = result.payload;
          if (role === 'owner') {

            router.push(`/owners/${id}`);
          }
          else if (role === 'vet') {
            router.push('/vets');
          }
          else if (role === 'admin') {
            router.push('/admin');
          }
        }
      })

    /*try {
      
      const response = await api.post('/api/auth/login', {
        email,
        password,
      });

      const { token, user } = response.data;

      
      Cookies.set('token', token, { expires: 1, path: '/' });
      const role = user.roles[0];
      Cookies.set('role', role, { expires: 1, path: '/' });

      
      if (role === 'owner') router.push(`/owners/${user.id}`);
      else if (role === 'vet') router.push('/vets');
      else if (role === 'admin') router.push('/admin');
    } catch (err: any) {
      console.error('Login failed:', err.response?.data || err.message);  
      alert('Login failed. Please check your credentials.');
    }*/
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
              className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm text-gray-800"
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
