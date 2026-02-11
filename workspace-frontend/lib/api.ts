const BASE_URL = 'http://localhost:3000';

export async function api(path: string, options: RequestInit = {}) {
  const token = localStorage.getItem('token');

  const res = await fetch(BASE_URL + path, {
    ...options,
    headers: {
      ...(options.body && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (res.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    return;
  }

  if (!res.ok) {
    throw new Error(await res.text());
  }

  return res.json();
}
