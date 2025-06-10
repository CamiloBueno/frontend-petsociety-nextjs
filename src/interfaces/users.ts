export interface User {
    id: string;
    name: string;
    lastname: string;
    email: string;
    address: string;
    phone: string;
    roles: string[];
    password?: string;

  }

  export type UserType = {
    id: string;
    name: string;
    lastname: string;
    email: string;
    address: string;
    phone: string;
    roles: string[];
    password?: string;
  }
  