// Frontend/src/lib/api.ts

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function fetcher(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('accessToken');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

export const api = {
  auth: {
    signup: (data: any) => fetcher('/auth/signup', { method: 'POST', body: JSON.stringify(data) }),
    login: (data: any) => fetcher('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    getMe: () => fetcher('/auth/me'),
  },
  notes: {
    getAll: (params: string = '') => fetcher(`/notes${params}`),
    getOne: (id: string) => fetcher(`/notes/${id}`),
    create: (data: any) => fetcher('/notes', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => fetcher(`/notes/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    delete: (id: string) => fetcher(`/notes/${id}`, { method: 'DELETE' }),
  },
  ai: {
    summarize: (id: string) => fetcher(`/ai/summary/${id}`, { method: 'POST' }),
    extractTasks: (id: string) => fetcher(`/ai/action-items/${id}`, { method: 'POST' }),
  },
  analytics: {
    getOverview: () => fetcher('/analytics/overview'),
    getTags: () => fetcher('/analytics/tags'),
  }
};
