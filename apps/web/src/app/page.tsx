"use client";

import { LessonCard } from "@/components/LessonCard";
import { StreakBadge } from "@/components/StreakBadge";
import { ProgressBar } from "@/components/ProgressBar";
import { useStreak } from "@/hooks/useStreak";
import { useProgress } from "@/hooks/useProgress";
import quizzes from "@/data/quizzes.json";
import { Coins, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { currentStreak, longestStreak } = useStreak();
  const { completedLessons, totalEarnings, isCompletedToday, getCompletionPercentage } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...new Set(quizzes.map(q => q.category))];
  const filteredQuizzes = selectedCategory === "All" 
    ? quizzes 
    : quizzes.filter(q => q.category === selectedCategory);

  return (
    <main className="min-h-screen bg-slate-50 flex justify-center">
      <div className="w-full max-w-[450px] bg-white min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4 border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-blue-50">
          <h1 className="text-xl font-bold text-slate-900 mb-3">PesaSmart 🎓</h1>
          <StreakBadge streak={currentStreak} longestStreak={longestStreak} />
        </header>

        {/* Stats Section */}
        <div className="p-4 bg-white border-b border-slate-100">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 rounded-xl border border-emerald-200">
              <div className="flex items-center gap-2 mb-1">
                <Coins className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-medium text-emerald-700">Total Earned</span>
              </div>
              <div className="text-2xl font-bold text-emerald-900">{totalEarnings.toFixed(2)} cUSD</div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-xl border border-blue-200">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-medium text-blue-700">Completed</span>
              </div>
              <div className="text-2xl font-bold text-blue-900">{completedLessons.size}/{quizzes.length}</div>
            </div>
          </div>
          <ProgressBar 
            percentage={getCompletionPercentage(quizzes.length)} 
            totalLessons={quizzes.length}
            completedLessons={completedLessons.size}
          />
        </div>

        {/* Category Filter */}
        <div className="p-4 border-b border-slate-100 overflow-x-auto">
          <div className="flex gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4">
          <h2 className="text-lg font-semibold mb-3 text-slate-800">
            {selectedCategory === "All" ? "All Lessons" : selectedCategory}
          </h2>
          <div className="space-y-2">
            {filteredQuizzes.map((quiz) => (
              <LessonCard 
                key={quiz.id} 
                lesson={{
                  ...quiz,
                  completed: completedLessons.has(quiz.id),
                  completedToday: isCompletedToday(quiz.id),
                }} 
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
