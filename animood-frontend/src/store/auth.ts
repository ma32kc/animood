// stores/useAuthStore.ts (или общий store)
import { create } from 'zustand';

interface AuthState {
  token: string | null;
  setToken: (token: string | null) => void;
  isOnboardingPending: boolean;
  setOnboardingPending: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('auth_token'),
  isOnboardingPending: localStorage.getItem('onboarding_pending') === 'true',

  setToken: (token) => {
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
    set({ token });
  },

  setOnboardingPending: (value) => {
    if (value) {
      localStorage.setItem('onboarding_pending', 'true');
    } else {
      localStorage.removeItem('onboarding_pending');
    }
    set({ isOnboardingPending: value });
  },
}));
