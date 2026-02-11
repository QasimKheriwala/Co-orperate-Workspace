'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function TaskModal({ onCreate, onClose }: any) {
  const [title, setTitle] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [assigneeId, setAssigneeId] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const data = await api('/users');
    setUsers(data);
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white border rounded-xl p-6 w-80">

        <h2 className="font-medium mb-4">Create Task</h2>

        <input
          className="border rounded-lg px-3 py-2 w-full mb-3"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="border rounded-lg px-3 py-2 w-full mb-4"
          value={assigneeId}
          onChange={(e) => setAssigneeId(e.target.value)}
        >
          <option value="">Assign user</option>

          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => onCreate(title, assigneeId)}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            Create
          </button>

          <button onClick={onClose}>Cancel</button>
        </div>

      </div>
    </div>
  );
}
