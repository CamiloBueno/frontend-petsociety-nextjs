'use client';

import api from '@/lib/api';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await api.post('/auth/register', {
        name,
        lastname,
        phone,
        address,
        email,
        password,
        roles: ['owner'],
      });

      alert('Registration successful!');
      router.push('/auth/login');
    } catch (error: any) {
      console.error('Registration failed:', error.response?.data || error.message);
      alert('Registration failed. Please check the console.');
    }
  };

  return (
    <div className="w-screen h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="bg-blue-400 text-white text-center py-4 rounded-t-xl text-xl font-semibold shadow-md">
          <span className="text-2xl">🐾</span> Veterinary Center
        </div>
        <div className="bg-white p-8 rounded-b-xl shadow-md space-y-4">
          <h1 className="text-xl font-bold text-center mb-4">Create Account</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm"
              required
            />
            <input
              type="text"
              placeholder="Lastname"
              value={lastname}
              onChange={e => setLastname(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm"
              required
            />
            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm"
              required
            />
            <input
              type="text"
              placeholder="Address"
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md shadow-sm"
              required
            />
            <Button type="submit" className="w-full">Register</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
