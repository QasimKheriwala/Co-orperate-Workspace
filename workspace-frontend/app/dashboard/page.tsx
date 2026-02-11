'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const router = useRouter();

  const [projects, setProjects] = useState<any[]>([]);
  const [name, setName] = useState('');

  async function load() {
    const data = await api('/projects');
    setProjects(data);
  }

  async function create() {
    if (!name) return;

    await api('/projects', {
      method: 'POST',
      body: JSON.stringify({ name }),
    });

    setName('');
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-6xl">

      <h1 className="text-3xl font-semibold mb-10 tracking-tight">
        Projects
      </h1>

      <div className="flex gap-3 mb-12">
        <input
          className="border bg-white px-4 py-2 rounded-lg w-80"
          placeholder="Create project"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={create}
          className="bg-black text-white px-5 rounded-lg"
        >
          Create
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">

        {projects.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ y: -3 }}
            onClick={() => router.push(`/dashboard/${p.id}`)}
            className="bg-white border rounded-xl p-6 cursor-pointer hover:shadow"
          >
            <h2 className="font-medium">{p.name}</h2>
          </motion.div>
        ))}

      </div>

    </div>
  );
}
