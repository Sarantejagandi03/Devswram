import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';
const AUTH_STORAGE_KEY = 'devswarm-auth';

export const api = axios.create({
  baseURL: API_BASE,
});

export const getStoredAuth = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_error) {
    return null;
  }
};

export const persistAuth = (auth) => {
  if (!auth) {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    delete api.defaults.headers.common.Authorization;
    return;
  }

  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
  api.defaults.headers.common.Authorization = `Bearer ${auth.token}`;
};

const existingAuth = typeof window !== 'undefined' ? getStoredAuth() : null;
if (existingAuth?.token) {
  api.defaults.headers.common.Authorization = `Bearer ${existingAuth.token}`;
}

export { AUTH_STORAGE_KEY };
