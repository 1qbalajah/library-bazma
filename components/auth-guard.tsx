'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, getUser } from '@/lib/session';

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'user';
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const currentUser = getUser();
    
    if (!currentUser) {
      router.push('/auth');
      return;
    }

    if (requiredRole && currentUser.role !== requiredRole) {
      router.push('/');
      return;
    }

    setUser(currentUser);
    setLoading(false);
  }, [requiredRole, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700 mx-auto mb-4"></div>
          <p className="text-amber-900">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
