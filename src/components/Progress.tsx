import React from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  BarChart2,
  Sparkles
} from 'lucide-react';

export const Progress: React.FC = () => {
  const { profile, learningGaps } = useApp();

  const isResolved = learningGaps.every(g => g.status === 'resolved');

  return (
    <div className="space-y-8 animate-in fade-in pb-12">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold mb-2 border border-indigo-500/30">
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Learning Analytics & Growth Metrics</span>
          </div>
          <h1 className="font-extrabold text-2xl sm:text-3xl text-white">
            Progress & Performance Analytics
          </h1>
          <p className="text-xs sm:text-sm text-indigo-200 mt-1 max-w-xl">
            Track concept mastery, quiz accuracy, and AI learning gap resolutions over time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3.5 text-center">
            <span className="text-[10px] text-indigo-200 font-semibold uppercase">Overall Progress</span>
            <div className="text-2xl font-black text-white mt-0.5">{profile.overallProgress}%</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3.5 text-center">
            <span className="text-[10px] text-emerald-300 font-semibold uppercase">Gaps Resolved</span>
            <div className="text-2xl font-black text-emerald-400 mt-0.5">
              {learningGaps.filter(g => g.status === 'resolved').length}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Overall Progress</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-slate-900">{profile.overallProgress}%</span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              Was: 72%
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Quiz Accuracy</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-slate-900">{profile.quizAccuracy}%</span>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
              High
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Concepts Mastered</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-slate-900">{profile.conceptsMastered}</span>
            <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded">
              Topics
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Gaps Resolved</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-emerald-600">
              {learningGaps.filter(g => g.status === 'resolved').length}
            </span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              Active: {learningGaps.filter(g => g.status === 'active').length}
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Learning Streak</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-amber-600">{profile.streakDays} Days</span>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
              🔥 Streak
            </span>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-base text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            <span>Weekly Learning Progress</span>
          </h3>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-200">
            {[
              { day: 'Mon', score: 60 },
              { day: 'Tue', score: 65 },
              { day: 'Wed', score: 72 },
              { day: 'Thu', score: 68 },
              { day: 'Fri', score: 78 },
              { day: 'Sat', score: 75 },
              { day: 'Sun', score: profile.overallProgress }
            ].map(bar => (
              <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[10px] font-bold text-indigo-600">{bar.score}%</span>
                <div
                  className="w-full bg-gradient-to-t from-indigo-600 to-purple-500 rounded-t-xl transition-all duration-500"
                  style={{ height: `${bar.score}%` }}
                />
                <span className="text-[10px] font-semibold text-slate-500 mt-1">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-slate-900 mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <span>Concept Score Boost (Before vs After AI)</span>
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Python Loops</span>
                  <span className="text-emerald-600">
                    45% ➔ {isResolved ? '84% (+39%)' : '45% (Needs Reteaching)'}
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden flex">
                  <div className="bg-amber-400 h-full" style={{ width: '45%' }} />
                  {isResolved && <div className="bg-emerald-500 h-full animate-in slide-in-from-left" style={{ width: '39%' }} />}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Python Functions</span>
                  <span className="text-amber-600">52% (Needs Improvement)</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full" style={{ width: '52%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Variables</span>
                  <span className="text-emerald-600">90% (Mastered)</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full" style={{ width: '90%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900">
            💡 <strong>AI Insight:</strong> Students who complete AI Tanglish Reteaching modules demonstrate a <strong>+39% average score increase</strong> during targeted re-testing.
          </div>
        </div>

      </div>
    </div>
  );
};
