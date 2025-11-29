"use client";

import { useState, useEffect } from 'react';

interface CompletionRecord {
  lessonId: number;
  completedAt: string;
  earnedReward: string;
}

interface ProgressData {
  completedLessons: Set<number>;
  totalEarnings: number;
  completionHistory: CompletionRecord[];
  dailyCompletions: { [date: string]: number[] }; // date -> lessonIds completed that day
}

export function useProgress() {
  const [progressData, setProgressData] = useState<ProgressData>({
    completedLessons: new Set(),
    totalEarnings: 0,
    completionHistory: [],
    dailyCompletions: {},
  });

  useEffect(() => {
    // Load progress data from localStorage
    const stored = localStorage.getItem('pesasmart_progress');
    if (stored) {
      const parsed = JSON.parse(stored);
      setProgressData({
        ...parsed,
        completedLessons: new Set(parsed.completedLessons || []),
      });
    }
  }, []);

  const markLessonComplete = (lessonId: number, reward: string) => {
    const today = new Date().toDateString();
    
    const newRecord: CompletionRecord = {
      lessonId,
      completedAt: new Date().toISOString(),
      earnedReward: reward,
    };

    const newCompletedLessons = new Set(progressData.completedLessons);
    newCompletedLessons.add(lessonId);

    const newDailyCompletions = { ...progressData.dailyCompletions };
    if (!newDailyCompletions[today]) {
      newDailyCompletions[today] = [];
    }
    newDailyCompletions[today].push(lessonId);

    const newData: ProgressData = {
      completedLessons: newCompletedLessons,
      totalEarnings: progressData.totalEarnings + parseFloat(reward),
      completionHistory: [...progressData.completionHistory, newRecord],
      dailyCompletions: newDailyCompletions,
    };

    setProgressData(newData);
    
    // Save to localStorage (convert Set to Array for JSON)
    localStorage.setItem('pesasmart_progress', JSON.stringify({
      ...newData,
      completedLessons: Array.from(newData.completedLessons),
    }));
  };

  const isCompletedToday = (lessonId: number): boolean => {
    const today = new Date().toDateString();
    return progressData.dailyCompletions[today]?.includes(lessonId) || false;
  };

  const getCompletionPercentage = (totalLessons: number): number => {
    return Math.round((progressData.completedLessons.size / totalLessons) * 100);
  };

  return {
    ...progressData,
    markLessonComplete,
    isCompletedToday,
    getCompletionPercentage,
  };
}
