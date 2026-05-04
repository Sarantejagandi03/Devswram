import { create } from 'zustand';
import { api, getStoredAuth, persistAuth } from '../lib/api';

const normalizeError = (error) =>
  error?.response?.data?.error || error?.response?.data?.message || error.message || 'Something went wrong';

const storedAuth = getStoredAuth();

export const useAuthStore = create((set) => ({
  user: storedAuth?.user || null,
  token: storedAuth?.token || null,
  loading: false,
  error: null,

  login: async ({ email, password }) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      const auth = {
        token: data.token,
        user: {
          _id: data._id,
          username: data.username,
          email: data.email,
        },
      };
      persistAuth(auth);
      set({ ...auth, loading: false });
      return auth;
    } catch (error) {
      const message = normalizeError(error);
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },

  register: async ({ username, email, password }) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/register', { username, email, password });
      const auth = {
        token: data.token,
        user: {
          _id: data._id,
          username: data.username,
          email: data.email,
        },
      };
      persistAuth(auth);
      set({ ...auth, loading: false });
      return auth;
    } catch (error) {
      const message = normalizeError(error);
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },

  logout: () => {
    persistAuth(null);
    set({ user: null, token: null, loading: false, error: null });
  },

  clearError: () => set({ error: null }),
}));
