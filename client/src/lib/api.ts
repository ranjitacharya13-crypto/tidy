import axios from 'axios';

export const TOKEN_KEY = 'tidy_token';

export const api = axios.create({
  // Default to relative /api: works with Vite dev proxy and same-origin deployments/tunnels.
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

interface ApiErrorBody {
  error?: { message?: string; details?: unknown };
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as ApiErrorBody | undefined;
    if (body?.error?.message) return body.error.message;
    if (error.code === 'ERR_NETWORK') {
      return 'Cannot reach the Tidy API. Make sure the backend is running on port 5000.';
    }
    return error.message;
  }
  if (error instanceof Error) return error.message;
  return 'Something went wrong';
}

export function getErrorDetails(error: unknown): { path: string; message: string }[] {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as ApiErrorBody | undefined;
    if (Array.isArray(body?.error?.details)) {
      return body!.error!.details as { path: string; message: string }[];
    }
  }
  return [];
}
