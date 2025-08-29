import React from 'react';
import { Flame, Calendar, Trophy } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { LEVEL_NAMES, LEVEL_THRESHOLDS } from '../../types';

export const StreakDisplay: React.FC = () => {
  const { user } = useAuthStore();
  
  if (!user) return null;

  const currentLevel = user.level;
  const currentPoints = user.points;
  const levelName = LEVEL_NAMES[currentLevel] || 'Master';
  const nextLevelThreshold = LEVEL_THRESHOLDS[currentLevel + 1] || LEVEL_THRESHOLDS[10];
  const progress = Math.min((currentPoints / nextLevelThreshold) * 100, 100);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Flame className="w-6 h-6 mr-2" />
            <span className="font-semibold">Streak</span>
          </div>
          <span className="text-2xl font-bold">{user.streak}</span>
        </div>
        <p className="text-orange-100 text-sm">days in a row</p>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Trophy className="w-6 h-6 mr-2" />
            <span className="font-semibold">Level</span>
          </div>
          <span className="text-2xl font-bold">{currentLevel}</span>
        </div>
        <p className="text-purple-100 text-sm">{levelName}</p>
      </div>

      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Calendar className="w-6 h-6 mr-2" />
            <span className="font-semibold">Points</span>
          </div>
          <span className="text-2xl font-bold">{currentPoints.toLocaleString()}</span>
        </div>
        <div className="mt-3">
          <div className="bg-emerald-400 bg-opacity-30 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-emerald-100 text-xs mt-1">
            {nextLevelThreshold - currentPoints} to next level
          </p>
        </div>
      </div>
    </div>
  );
};