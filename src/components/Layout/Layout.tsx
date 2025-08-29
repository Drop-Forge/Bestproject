import React from 'react';
import { Navigation } from './Navigation';
import { useAuthStore } from '../../store/authStore';
import { TaskGate } from '../TaskGate/TaskGate';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isAuthenticated, hasTodayTask } = useAuthStore();
  
  if (!isAuthenticated) {
    return null; // Auth will be handled by Router
  }

  if (!hasTodayTask) {
    return <TaskGate />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navigation />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};