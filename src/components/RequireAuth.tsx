import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { jwtDecode } from 'jwt-decode';
import { useEffect } from 'react';
import { RootState } from '@/store/store';

export function RequireAuth({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
  const router = useRouter();
  const { token, role } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!token) {
      router.replace('/login');
      return;
    }
    try {
      const decoded: any = jwtDecode(token);
      if (decoded.exp * 1000 < Date.now()) {
        router.replace('/login');
        return;
      }
      if (allowedRoles && (!role || !allowedRoles.includes(role))) {
        router.replace('/unauthorized');
        return;
      }
    } catch {
      router.replace('/login');
    }
  }, [token, role, allowedRoles, router]);

  return <>{children}</>;
}