import { create } from 'zustand';

interface AuthState {
  token: string | null;
  setToken: (token: string | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('auth_token'),
  setToken: (token) => {
    console.log('setToken called:', token); // 👈 лог

    if (token) {
      localStorage.setItem('auth_token', token);
      console.log('auth_token set in localStorage:', token); // 👈 лог
    } else {
      localStorage.removeItem('auth_token');
      console.log('auth_token removed from localStorage'); // 👈 лог
    }

    set({ token });
    console.log('Zustand store updated:', token); // 👈 лог
  },
}));
