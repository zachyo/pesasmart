import Link from 'next/link';
import { CheckCircle, Circle, Lock, Award } from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  reward: string;
  difficulty?: string;
  category?: string;
  questions?: any[];
  completed?: boolean;
  completedToday?: boolean;
}

export function LessonCard({ lesson }: { lesson: Lesson }) {
  const getDifficultyColor = () => {
    switch (lesson.difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const isLocked = lesson.completedToday;

  return (
    <Link 
      href={isLocked ? '#' : `/lesson/${lesson.id}`} 
      className={`block mb-3 ${isLocked ? 'pointer-events-none opacity-60' : ''}`}
    >
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all active:scale-95">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-slate-900">{lesson.title}</h3>
              {!lesson.completed && !lesson.completedToday && (
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded">NEW</span>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {lesson.difficulty && (
                <span className={`px-2 py-0.5 text-xs font-semibold rounded ${getDifficultyColor()}`}>
                  {lesson.difficulty}
                </span>
              )}
              {lesson.category && (
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-medium rounded">
                  {lesson.category}
                </span>
              )}
              {lesson.questions && (
                <span className="text-xs text-slate-500">
                  {lesson.questions.length} questions
                </span>
              )}
            </div>
          </div>
          <div className="ml-3">
            {isLocked ? (
              <Lock className="text-slate-400 w-6 h-6" />
            ) : lesson.completed ? (
              <CheckCircle className="text-emerald-500 w-6 h-6" />
            ) : (
              <Circle className="text-slate-300 w-6 h-6" />
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1 text-emerald-600 font-bold">
            <Award className="w-4 h-4" />
            <span className="text-sm">+{lesson.reward} cUSD</span>
          </div>
          {isLocked && (
            <span className="text-xs text-slate-500 font-medium">Come back tomorrow</span>
          )}
        </div>
      </div>
    </Link>
  );
}
