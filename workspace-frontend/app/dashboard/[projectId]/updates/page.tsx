'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';

export default function UpdatesPage() {
  const params = useParams();
  const projectId = params.projectId as string;

  const [updates, setUpdates] = useState<any[]>([]);
  const [type, setType] = useState('daily');
  const [text, setText] = useState('');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await api(`/updates/${projectId}`);
    setUpdates(data);
  }

  async function create() {
    if (!text) return;

    await api('/updates', {
      method: 'POST',
      body: JSON.stringify({
        projectId,
        userId: '1', // current user (simple for now)
        type,
        description: text,
      }),
    });

    setText('');
    load();
  }

  return (
    <div className="max-w-3xl">

      <h1 className="text-2xl font-semibold mb-8">
        Updates
      </h1>

      {/* form */}
      <div className="bg-white border rounded-xl p-6 mb-10">

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border rounded-lg px-3 py-2 mb-4"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>

        <textarea
          placeholder="Write update..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border rounded-lg w-full p-3 mb-4"
        />

        <button
          onClick={create}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Add Update
        </button>
      </div>

      {/* list */}
      <div className="space-y-4">

        {updates.map((u) => (
          <div key={u.id} className="bg-white border rounded-xl p-4">

            <div className="text-xs text-gray-500 mb-2">
              {u.type.toUpperCase()} • {new Date(u.createdAt).toLocaleString()}
            </div>

            <p>{u.description}</p>

          </div>
        ))}

      </div>

    </div>
  );
}
