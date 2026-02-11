'use client';

import Sidebar from '@/components/Sidebar';
import { isLoggedIn } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardLayout({ children }: any) {
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn()) router.push('/login');
  }, []);

  return (
    <div className="flex h-screen">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <header className="h-14 bg-white border-b flex items-center px-8 text-sm font-medium">
          Internal Workspace
        </header>

        <main className="flex-1 overflow-auto p-10">
          {children}
        </main>

      </div>

    </div>
  );
}
