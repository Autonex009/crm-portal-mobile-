import { create } from 'zustand';

interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatarInitials: string;
}

interface AuthState {
  isSplashVisible: boolean;
  isAuthenticated: boolean;
  user: UserProfile | null;

  // Actions
  finishSplash: () => void;
  login: (email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isSplashVisible: true,
  isAuthenticated: false,
  user: null,

  finishSplash: () => {
    set({ isSplashVisible: false });
  },

  login: (email: string) => {
    set({
      isAuthenticated: true,
      user: {
        name: 'Karan Paigude',
        email: email || 'karan@crmmobile.com',
        role: 'Admin & Enterprise Sales Director',
        avatarInitials: 'KP',
      },
    });
  },

  logout: () => {
    set({
      isAuthenticated: false,
      user: null,
      isSplashVisible: false,
    });
  },
}));
