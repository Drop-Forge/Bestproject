import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, MessageSquare, Calendar, Trophy, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export const Navigation: React.FC = () => {
  const location = useLocation();
  const { logout, hasTodayTask } = useAuthStore();
  
  const isLocked = !hasTodayTask;
  
  const navItems = [
    { path: '/', icon: Home, label: 'Home', locked: false },
    { path: '/flashcards', icon: BookOpen, label: 'Flashcards', locked: isLocked },
    { path: '/qa', icon: MessageSquare, label: 'Q&A', locked: isLocked },
    { path: '/planner', icon: Calendar, label: 'Planner', locked: isLocked },
    { path: '/rewards', icon: Trophy, label: 'Rewards', locked: isLocked },
    { path: '/settings', icon: Settings, label: 'Settings', locked: false },
  ];

  return (
    <nav className="bg-white border-r border-gray-200 w-64 min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-gray-900">StudyHub</h1>
        <p className="text-sm text-gray-500">Master every subject</p>
      </div>
      
      <ul className="space-y-2">
        {navItems.map(({ path, icon: Icon, label, locked }) => (
          <li key={path}>
            {locked ? (
              <div className="flex items-center px-3 py-2 text-gray-400 cursor-not-allowed">
                <Icon className="mr-3 h-5 w-5" />
                <span className="opacity-50">{label}</span>
                <div className="ml-auto w-2 h-2 bg-red-400 rounded-full"></div>
              </div>
            ) : (
              <Link
                to={path}
                className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === path
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                <span>{label}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
      
      <div className="absolute bottom-4 left-4 right-4">
        <button
          onClick={logout}
          className="flex items-center w-full px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};