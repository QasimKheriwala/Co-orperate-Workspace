'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';

export default function ActivityPage() {
  const params = useParams();
  const projectId = params.projectId as string;

  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await api(`/activity/${projectId}`);
    setLogs(data);
  }

  return (
    <div className="max-w-3xl">

      <h1 className="text-2xl font-semibold mb-8">
        Activity
      </h1>

      <div className="space-y-4">

        {logs.map((l) => (
          <div
            key={l.id}
            className="bg-white border rounded-lg p-4 text-sm"
          >
            <div className="text-gray-500 text-xs mb-1">
              {new Date(l.createdAt).toLocaleString()}
            </div>

            <div>{l.message}</div>
          </div>
        ))}

      </div>

    </div>
  );
}
