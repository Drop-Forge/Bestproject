import React, { useState } from 'react';
import { Calendar, Clock, Plus, CheckCircle2, Circle } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useAuthStore } from '../store/authStore';
import { format, isToday } from 'date-fns';

type PlannerTab = 'todo' | 'timetable' | 'revision';

export const Planner: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PlannerTab>('todo');
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [intensity, setIntensity] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [estimateMin, setEstimateMin] = useState(30);
  
  const { tasks, addTask, updateTask, revisionTopics } = useAppStore();
  const { user } = useAuthStore();

  const todayTasks = tasks.filter(task => isToday(new Date(task.date)));
  const upcomingTasks = tasks.filter(task => !isToday(new Date(task.date)));

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    addTask({
      userId: user.id,
      title,
      subject,
      intensity,
      estimateMin,
      date: new Date().toISOString(),
      status: 'pending'
    });

    setShowTaskModal(false);
    setTitle('');
    setSubject('');
    setIntensity('Medium');
    setEstimateMin(30);
  };

  const toggleTaskStatus = (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
    updateTask(taskId, { 
      status: newStatus,
      completedAt: newStatus === 'completed' ? new Date().toISOString() : undefined
    });
  };

  const tabs = [
    { id: 'todo', label: 'To-Do', icon: CheckCircle2 },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'revision', label: 'Revision', icon: Calendar }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Study Planner</h1>
          <p className="text-gray-600">Organize your learning with intelligent scheduling</p>
        </div>
        {activeTab === 'todo' && (
          <button
            onClick={() => setShowTaskModal(true)}
            className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-emerald-600 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Task
          </button>
        )}
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="flex border-b border-gray-200">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as PlannerTab)}
              className={`flex-1 flex items-center justify-center px-6 py-4 font-medium transition-colors ${
                activeTab === id
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5 mr-2" />
              {label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'todo' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Tasks</h3>
                <div className="space-y-3">
                  {todayTasks.length === 0 ? (
                    <div className="text-center py-12">
                      <Circle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No tasks for today</p>
                    </div>
                  ) : (
                    todayTasks.map((task) => (
                      <div
                        key={task.id}
                        className={`p-4 border rounded-xl transition-all ${
                          task.status === 'completed'
                            ? 'bg-emerald-50 border-emerald-200'
                            : 'bg-white border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <button
                              onClick={() => toggleTaskStatus(task.id, task.status)}
                              className={`mr-4 transition-colors ${
                                task.status === 'completed'
                                  ? 'text-emerald-500 hover:text-emerald-600'
                                  : 'text-gray-400 hover:text-gray-600'
                              }`}
                            >
                              {task.status === 'completed' ? (
                                <CheckCircle2 className="w-6 h-6" />
                              ) : (
                                <Circle className="w-6 h-6" />
                              )}
                            </button>
                            <div>
                              <h4 className={`font-medium ${
                                task.status === 'completed' 
                                  ? 'text-gray-500 line-through' 
                                  : 'text-gray-900'
                              }`}>
                                {task.title}
                              </h4>
                              <p className="text-sm text-gray-500">
                                {task.subject} • {task.estimateMin}min • {task.intensity} intensity
                              </p>
                            </div>
                          </div>
                          
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                            task.intensity === 'High' 
                              ? 'bg-red-100 text-red-700'
                              : task.intensity === 'Medium'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {task.intensity}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {upcomingTasks.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Tasks</h3>
                  <div className="space-y-3">
                    {upcomingTasks.slice(0, 5).map((task) => (
                      <div
                        key={task.id}
                        className="p-4 bg-gray-50 border border-gray-200 rounded-xl"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900">{task.title}</h4>
                            <p className="text-sm text-gray-500">
                              {task.subject} • {format(new Date(task.date), 'MMM d')}
                            </p>
                          </div>
                          <div className="text-sm text-gray-400">
                            {task.estimateMin}min
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'timetable' && (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Auto-Schedule Coming Soon</h3>
              <p className="text-gray-500">
                AI-powered timetable that automatically schedules your tasks based on intensity and available time.
              </p>
            </div>
          )}

          {activeTab === 'revision' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Spaced Repetition Schedule</h3>
              
              {revisionTopics.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Revision Topics</h3>
                  <p className="text-gray-500">
                    Complete flashcard sessions to add topics to your revision schedule.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {revisionTopics.map((topic) => (
                    <div
                      key={topic.id}
                      className="p-4 bg-white border border-gray-200 rounded-xl hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{topic.title}</h4>
                        <span className="text-sm text-gray-500">
                          {format(new Date(topic.nextDate), 'MMM d')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{topic.subject}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          Interval: {topic.intervalDays} days
                        </span>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Review Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Create New Task</h3>
            
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Task Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Study organic chemistry reactions"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Chemistry"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Intensity</label>
                  <select
                    value={intensity}
                    onChange={(e) => setIntensity(e.target.value as 'Low' | 'Medium' | 'High')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Time (min)</label>
                  <input
                    type="number"
                    value={estimateMin}
                    onChange={(e) => setEstimateMin(Number(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="5"
                    max="240"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowTaskModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-4 py-3 rounded-xl hover:from-blue-600 hover:to-emerald-600 transition-all duration-200"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};