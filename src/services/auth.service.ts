'use client';

import axios, { AxiosInstance } from 'axios';
import Cookies from 'js-cookie';

export class AuthService {
  protected readonly axios: AxiosInstance;

  constructor(url: string) {
    this.axios = axios.create({
      baseURL: url,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 3000,
    });
  }

  async login(email: string, password: string): Promise<any> {
    const response = await this.axios.post('/api/auth/login', {
      email,
      password,
    });

    const { token, user } = response.data;

    Cookies.set('token', token);
    Cookies.set('role', user.roles[0]); // Usa el primer rol
    Cookies.set('userId', user.id);

    return { role: user.roles[0], token, id: user.id };
  }

  logout() {
    Cookies.remove('token');
    Cookies.remove('role');
    Cookies.remove('userId');
    window.location.href = '/login';
  }

  getRole() {
    return Cookies.get('role');
  }

  isAuthenticated(): boolean {
    return !!Cookies.get('token');
  }
}
