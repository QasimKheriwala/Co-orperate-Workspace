'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function TaskDetails({ task, onClose }: any) {
  const [comments, setComments] = useState<any[]>([]);
  const [text, setText] = useState('');

  const [files, setFiles] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);

  // -------------------------
  // LOAD COMMENTS
  // -------------------------
  async function loadComments() {
    const data = await api(`/comments/${task.id}`);
    setComments(data);
  }

  // -------------------------
  // LOAD FILES
  // -------------------------
  async function loadFiles() {
    const data = await api(`/files/${task.id}`);
    setFiles(data);
  }

  // -------------------------
  // ADD COMMENT
  // -------------------------
  async function addComment() {
    if (!text) return;

    await api('/comments', {
      method: 'POST',
      body: JSON.stringify({
        taskId: task.id,
        message: text,
      }),
    });

    setText('');
    loadComments();
  }

  // -------------------------
  // UPLOAD FILE
  // -------------------------
  async function uploadFile(e: any) {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const form = new FormData();
    form.append('file', file);
    form.append('taskId', task.id);

    const token = localStorage.getItem('token');

    await fetch('http://localhost:3000/files/upload', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    });

    setUploading(false);
    loadFiles();
  }

  // -------------------------
  useEffect(() => {
    loadComments();
    loadFiles();
  }, []);

  // -------------------------
  return (
    <div className="fixed right-0 top-0 w-96 h-full bg-white shadow-xl p-4 overflow-y-auto border-l">

      <button onClick={onClose} className="mb-4 text-sm text-gray-500">
        Close ✕
      </button>

      <h2 className="text-lg font-bold mb-4">{task.title}</h2>

      {/* ================= COMMENTS ================= */}
      <h3 className="font-semibold mb-2">Comments</h3>

      <div className="space-y-2 mb-4">
        {comments.map((c) => (
          <div key={c.id} className="bg-gray-100 p-2 rounded text-sm">
            {c.message}
          </div>
        ))}
      </div>

      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 flex-1"
          placeholder="Add comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          onClick={addComment}
          className="bg-blue-600 text-white px-3 rounded"
        >
          Send
        </button>
      </div>

      {/* ================= FILES ================= */}
      <h3 className="font-semibold mb-2">Attachments</h3>

      <input
        type="file"
        onChange={uploadFile}
        className="mb-3"
      />

      {uploading && <p className="text-sm text-gray-500">Uploading...</p>}

      <div className="space-y-2">
        {files.map((f) => (
          <a
            key={f.id}
            href={`http://localhost:3000/${f.path}`}
            target="_blank"
            className="block bg-gray-100 p-2 rounded text-sm hover:bg-gray-200"
          >
            📎 {f.filename}
          </a>
        ))}
      </div>

    </div>
  );
}
