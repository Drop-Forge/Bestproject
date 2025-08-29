import React from 'react';
import { BookOpen, MessageSquare, Calendar, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DailyQuote } from '../components/Home/DailyQuote';
import { StreakDisplay } from '../components/Home/StreakDisplay';
import { useAppStore } from '../store/appStore';
import { useAuthStore } from '../store/authStore';
import { format, isToday } from 'date-fns';

export const Home: React.FC = () => {
  const { tasks, revisionTopics } = useAppStore();
  const { user } = useAuthStore();
  
  const todayTasks = tasks.filter(task => isToday(new Date(task.date)));
  const upcomingRevisions = revisionTopics
    .filter(topic => new Date(topic.nextDate) <= new Date())
    .slice(0, 3);

  const quickActions = [
    {
      title: 'Ask AI',
      description: 'Get instant answers',
      icon: MessageSquare,
      path: '/qa',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Create Flashcards',
      description: 'Generate from notes',
      icon: BookOpen,
      path: '/flashcards',
      gradient: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Plan Studies',
      description: 'Organize your time',
      icon: Calendar,
      path: '/planner',
      gradient: 'from-purple-500 to-indigo-500'
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">Let's make today a productive study day.</p>
      </div>

      <StreakDisplay />
      <DailyQuote />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                to={action.path}
                className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.gradient} flex items-center justify-center mr-4`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Tasks</h2>
            <div className="space-y-3">
              {todayTasks.length === 0 ? (
                <div className="bg-gray-50 rounded-xl p-6 text-center">
                  <Calendar className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">No tasks for today</p>
                  <Link
                    to="/planner"
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    Add your first task
                  </Link>
                </div>
              ) : (
                todayTasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{task.title}</h3>
                        <p className="text-sm text-gray-500">
                          {task.subject} • {task.estimateMin}min • {task.intensity}
                        </p>
                      </div>
                      {task.status === 'completed' && (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Due for Review</h2>
            <div className="space-y-3">
              {upcomingRevisions.length === 0 ? (
                <div className="bg-gray-50 rounded-xl p-6 text-center">
                  <BookOpen className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">All caught up!</p>
                </div>
              ) : (
                upcomingRevisions.map((topic) => (
                  <div
                    key={topic.id}
                    className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{topic.title}</h3>
                        <p className="text-sm text-gray-500">
                          Due {format(new Date(topic.nextDate), 'MMM d')}
                        </p>
                      </div>
                      <Link
                        to="/planner?tab=revision"
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        Review
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};