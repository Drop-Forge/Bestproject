import React from 'react';
import { Trophy, Star, Flame, Target, Award } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAppStore } from '../store/appStore';
import { LEVEL_NAMES, LEVEL_THRESHOLDS } from '../types';

export const Rewards: React.FC = () => {
  const { user } = useAuthStore();
  const { pointsHistory } = useAppStore();
  
  if (!user) return null;

  const currentLevel = user.level;
  const currentPoints = user.points;
  const levelName = LEVEL_NAMES[currentLevel] || 'Master';
  const nextLevelThreshold = LEVEL_THRESHOLDS[currentLevel + 1] || LEVEL_THRESHOLDS[10];
  const progress = Math.min((currentPoints / nextLevelThreshold) * 100, 100);
  
  const pointsToNext = nextLevelThreshold - currentPoints;

  const badges = [
    { name: 'First Steps', description: 'Complete your first task', icon: Target, unlocked: true },
    { name: 'Streak Starter', description: '7 day study streak', icon: Flame, unlocked: user.streak >= 7 },
    { name: 'Knowledge Seeker', description: 'Ask 50 AI questions', icon: Star, unlocked: false },
    { name: 'Card Master', description: 'Master your first deck', icon: Award, unlocked: false },
  ];

  const recentEvents = pointsHistory.slice(-10).reverse();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Rewards & Progress</h1>
        <p className="text-gray-600">Track your learning journey from Bronze to Energon</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Level {currentLevel}</h2>
                <p className="text-purple-100">{levelName}</p>
              </div>
              <Trophy className="w-12 h-12 text-purple-200" />
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-purple-100">Progress to next level</span>
                <span className="font-medium">{currentPoints.toLocaleString()} / {nextLevelThreshold.toLocaleString()}</span>
              </div>
              <div className="bg-purple-400 bg-opacity-30 rounded-full h-3">
                <div 
                  className="bg-white h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            
            <p className="text-purple-100 text-sm">
              {pointsToNext > 0 ? `${pointsToNext.toLocaleString()} points to ${LEVEL_NAMES[currentLevel + 1]}` : 'Max level reached!'}
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Level Ladder</h3>
            <div className="space-y-3">
              {Object.entries(LEVEL_THRESHOLDS).map(([level, threshold]) => {
                const levelNum = parseInt(level);
                const isUnlocked = currentLevel >= levelNum;
                const isCurrent = currentLevel === levelNum;
                
                return (
                  <div
                    key={level}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                      isCurrent 
                        ? 'bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200'
                        : isUnlocked
                        ? 'bg-emerald-50 border border-emerald-200'
                        : 'bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                        isUnlocked 
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gray-300 text-gray-500'
                      }`}>
                        {levelNum}
                      </div>
                      <div>
                        <p className={`font-medium ${isUnlocked ? 'text-gray-900' : 'text-gray-500'}`}>
                          {LEVEL_NAMES[levelNum]}
                        </p>
                        <p className="text-sm text-gray-500">{threshold.toLocaleString()} points</p>
                      </div>
                    </div>
                    {isCurrent && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                        Current
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
            <div className="grid grid-cols-1 gap-3">
              {badges.map((badge) => (
                <div
                  key={badge.name}
                  className={`p-4 rounded-xl border transition-all ${
                    badge.unlocked
                      ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                      badge.unlocked
                        ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white'
                        : 'bg-gray-300 text-gray-500'
                    }`}>
                      <badge.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`font-medium ${badge.unlocked ? 'text-gray-900' : 'text-gray-500'}`}>
                        {badge.name}
                      </h4>
                      <p className="text-sm text-gray-500">{badge.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Points</h3>
            <div className="space-y-3">
              {recentEvents.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No recent activity</p>
              ) : (
                recentEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900 capitalize">
                        {event.type.replace('_', ' ')}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(event.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="text-emerald-600 font-semibold">
                      +{event.amount}
                    </span>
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