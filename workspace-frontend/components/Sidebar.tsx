'use client';

import { useRouter, usePathname } from 'next/navigation';
import { logout } from '@/lib/auth';

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  function Item({ href, label }: { href: string; label: string }) {
    const active = pathname === href;

    return (
      <button
        onClick={() => router.push(href)}
        className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition
        ${
          active
            ? 'bg-white text-black'
            : 'text-gray-400 hover:text-white hover:bg-gray-800'
        }`}
      >
        {label}
      </button>
    );
  }

  return (
    <aside className="w-64 bg-gray-950 text-white flex flex-col p-6">

      <h1 className="text-lg font-semibold mb-10 tracking-tight">
        Workspace
      </h1>

      <nav className="flex flex-col gap-2">
        <Item href="/dashboard" label="Projects" />
        <Item href="/dashboard/activity" label="Activity" />
      </nav>

      <div className="mt-auto">
        <button
          onClick={logout}
          className="text-sm text-gray-400 hover:text-white"
        >
          Logout
        </button>
      </div>

    </aside>
  );
}
