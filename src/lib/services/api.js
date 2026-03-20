import { getAuth } from '../stores/auth.svelte.js';
import { getToast } from '../stores/toast.svelte.js';

async function request(url, options = {}) {
  const auth = getAuth();
  const toast = getToast();

  const headers = { ...options.headers };

  // No añadir Content-Type si es FormData (el browser lo pone con boundary)
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth.token) {
    headers['Authorization'] = `Bearer ${auth.token}`;
  }

  try {
    const res = await fetch(url, { ...options, headers });

    if (res.status === 401) {
      auth.logout();
      toast.showError('Sesión expirada. Inicia sesión nuevamente.');
      return null;
    }

    if (res.status === 403) {
      toast.showError('No tienes permisos para esta acción.');
      return null;
    }

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || `Error ${res.status}`);
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
      toast.showError('Error de conexión. Verifica que el servidor esté activo.');
      return null;
    }
    throw err;
  }
}

export const api = {
  get: (url) => request(url),
  post: (url, body) => request(url, {
    method: 'POST',
    body: body instanceof FormData ? body : JSON.stringify(body)
  }),
  put: (url, body) => request(url, {
    method: 'PUT',
    body: body instanceof FormData ? body : JSON.stringify(body)
  }),
  patch: (url, body) => request(url, {
    method: 'PATCH',
    body: JSON.stringify(body)
  }),
  delete: (url, body) => request(url, {
    method: 'DELETE',
    body: body ? JSON.stringify(body) : undefined
  })
};
