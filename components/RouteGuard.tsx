'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/auth/useAuth';

interface RouteGuardProps {
  children: React.ReactNode;
}

export const RouteGuard = ({ children }: RouteGuardProps) => {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const protectedRoutes = ['/dashboard'];
  const authRoutes = ['/login', '/signup'];

  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isAuthRoute = authRoutes.includes(pathname);

  useEffect(() => {
    if (!isLoading) {
      // Only redirect to login if user is not authenticated and trying to access protected routes
      if (isProtectedRoute && !isAuthenticated) {
        router.push('/login');
        return;
      }

      // Only redirect to dashboard if user is authenticated and on auth routes
      if (isAuthRoute && isAuthenticated) {
        router.push('/dashboard');
        return;
      }
    }
  }, [isAuthenticated, isLoading, isProtectedRoute, isAuthRoute, router]);

  // Show loading spinner for protected routes while checking auth
  if (isLoading && isProtectedRoute) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Don't render auth routes if user is authenticated (prevent flash)
  if (isAuthRoute && isAuthenticated && !isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Don't render protected routes if user is not authenticated (prevent flash)
  if (isProtectedRoute && !isAuthenticated && !isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return <>{children}</>;
};
