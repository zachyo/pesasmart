"use client";

interface ProgressBarProps {
  percentage: number;
  totalLessons: number;
  completedLessons: number;
}

export function ProgressBar({ percentage, totalLessons, completedLessons }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-700">Your Progress</span>
        <span className="text-sm font-bold text-emerald-600">{percentage}%</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between items-center mt-1">
        <span className="text-xs text-slate-500">{completedLessons} of {totalLessons} lessons</span>
        {percentage === 100 && <span className="text-xs font-bold text-emerald-600">🎉 Complete!</span>}
      </div>
    </div>
  );
}
