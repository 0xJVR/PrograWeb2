import { push } from 'svelte-spa-router';

let token = $state(localStorage.getItem('token'));
let user = $state(null);
let loading = $state(false);
let error = $state(null);

let isAuthenticated = $derived(token !== null && user !== null);
let isAdmin = $derived(user?.role === 'admin');
let displayName = $derived(user?.name || '');

// Persistir token en localStorage de forma imperativa
function setToken(newToken) {
  token = newToken;
  if (newToken) {
    localStorage.setItem('token', newToken);
  } else {
    localStorage.removeItem('token');
  }
}

async function login(credentials) {
  loading = true;
  error = null;
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Error al iniciar sesión');
    setToken(data.token);
    user = data.user;
    push('/products');
  } catch (err) {
    error = err.message;
    throw err;
  } finally {
    loading = false;
  }
}

async function register(data) {
  loading = true;
  error = null;
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Error al registrarse');
    setToken(result.token);
    user = result.user;
    push('/products');
  } catch (err) {
    error = err.message;
    throw err;
  } finally {
    loading = false;
  }
}

function logout() {
  setToken(null);
  user = null;
  error = null;
  push('/login');
}

async function restoreSession() {
  if (!token) return;
  loading = true;
  try {
    const res = await fetch('/api/auth/verify', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) {
      setToken(null);
      user = null;
      return;
    }
    const data = await res.json();
    user = data.user;
  } catch {
    setToken(null);
    user = null;
  } finally {
    loading = false;
  }
}

export function getAuth() {
  return {
    get token() { return token; },
    get user() { return user; },
    get loading() { return loading; },
    get error() { return error; },
    get isAuthenticated() { return isAuthenticated; },
    get isAdmin() { return isAdmin; },
    get displayName() { return displayName; },
    login,
    register,
    logout,
    restoreSession
  };
}
