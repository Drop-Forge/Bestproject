import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  hasTodayTask: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  setHasTodayTask: (hasTask: boolean) => void;
  checkTodayTask: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      hasTodayTask: false,
      login: async (email: string, password: string) => {
        // Mock login - in real app this would call your auth service
        const mockUser: User = {
          id: '1',
          name: email.split('@')[0],
          email,
          streak: 5,
          level: 2,
          points: 350,
          modelDefaults: {
            flashcards: 'GPT-4',
            qa: 'Claude-3'
          },
          settings: {
            theme: 'light',
            notifications: true
          },
          createdAt: new Date().toISOString()
        };
        
        set({ 
          user: mockUser, 
          isAuthenticated: true,
          hasTodayTask: get().checkTodayTask()
        });
      },
      logout: () => {
        set({ user: null, isAuthenticated: false, hasTodayTask: false });
      },
      setUser: (user: User) => {
        set({ user });
      },
      setHasTodayTask: (hasTask: boolean) => {
        set({ hasTodayTask: hasTask });
      },
      checkTodayTask: () => {
        // Check if user has created a task for today
        const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        const today = new Date().toDateString();
        return tasks.some((task: any) => new Date(task.date).toDateString() === today);
      }
    }),
    {
      name: 'auth-storage',
    }
  )
);