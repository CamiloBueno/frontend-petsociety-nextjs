import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes: Record<string, string> = {
  '/admin': 'admin',
  '/vets': 'vet',
  '/owners': 'owner',
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;
  const role = request.cookies.get('role')?.value;

  for (const [path, requiredRole] of Object.entries(protectedRoutes)) {
    if (pathname.startsWith(path)) {
      if (!token || role !== requiredRole) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/vets/:path*', '/owners/:path*'],
};
