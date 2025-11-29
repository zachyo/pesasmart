"use client";

import { Flame } from 'lucide-react';

interface StreakBadgeProps {
  streak: number;
  longestStreak: number;
}

export function StreakBadge({ streak, longestStreak }: StreakBadgeProps) {
  const getStreakColor = () => {
    if (streak >= 30) return 'text-purple-600 bg-purple-100';
    if (streak >= 7) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getStreakMessage = () => {
    if (streak >= 100) return '🏆 Century!';
    if (streak >= 30) return '💎 Diamond!';
    if (streak >= 7) return '⭐ Week!';
    if (streak >= 3) return '🔥 Hot!';
    return '✨ Start';
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`flex items-center gap-2 px-3 py-2 rounded-full ${getStreakColor()}`}>
        <Flame className="w-5 h-5" />
        <span className="font-bold text-lg">{streak}</span>
      </div>
      <div className="text-sm">
        <div className="font-semibold text-slate-900">{getStreakMessage()}</div>
        <div className="text-slate-500">Best: {longestStreak}</div>
      </div>
    </div>
  );
}
