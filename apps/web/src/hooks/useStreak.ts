"use client";

import { useState, useEffect } from 'react';

interface StreakData {
  currentStreak: number;
  lastCompletionDate: string | null;
  longestStreak: number;
}

export function useStreak() {
  const [streakData, setStreakData] = useState<StreakData>({
    currentStreak: 0,
    lastCompletionDate: null,
    longestStreak: 0,
  });

  useEffect(() => {
    // Load streak data from localStorage
    const stored = localStorage.getItem('pesasmart_streak');
    if (stored) {
      setStreakData(JSON.parse(stored));
    }
  }, []);

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastDate = streakData.lastCompletionDate;

    let newStreak = streakData.currentStreak;

    if (!lastDate) {
      // First time completing
      newStreak = 1;
    } else {
      const lastDateObj = new Date(lastDate);
      const todayObj = new Date(today);
      const diffTime = todayObj.getTime() - lastDateObj.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        // Same day, no change
        return;
      } else if (diffDays === 1) {
        // Consecutive day
        newStreak = streakData.currentStreak + 1;
      } else {
        // Streak broken
        newStreak = 1;
      }
    }

    const newData: StreakData = {
      currentStreak: newStreak,
      lastCompletionDate: today,
      longestStreak: Math.max(newStreak, streakData.longestStreak),
    };

    setStreakData(newData);
    localStorage.setItem('pesasmart_streak', JSON.stringify(newData));
  };

  return {
    ...streakData,
    updateStreak,
  };
}
