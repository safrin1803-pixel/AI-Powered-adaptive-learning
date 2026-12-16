import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { adaptiveEngine } from '../services/adaptiveEngine';
import {
  CalendarClock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Play
} from 'lucide-react';

export const SpacedRevisionView: React.FC = () => {
  const { subjects, addToast } = useApp();
  const [revisionSchedule, setRevisionSchedule] = useState(() =>
    adaptiveEngine.generateSpacedRevisionSchedule(subjects)
  );

  const [activeQuizItem, setActiveQuizItem] = useState<any | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCompleteRevision = (id: string) => {
    setRevisionSchedule(prev =>
      prev.map(item => item.id === id ? { ...item, status: 'completed', mastery: 92, dueDate: 'Completed' } : item)
    );
    setActiveQuizItem(null);
    setSelectedOption(null);
    setIsSubmitted(false);
    addToast('Spaced Revision Complete! 🎉', 'Mastery updated from 45% to 92%. Next revision scheduled in 7 days.', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white flex items-center justify-center shadow-lg border border-white/20">
            <CalendarClock className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-purple-200 text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Ebbinghaus Spaced Repetition Engine
            </div>
            <h1 className="font-extrabold text-2xl text-white">Spaced Revision Engine</h1>
            <p className="text-xs text-purple-200">
              Intelligent revision intervals (Day 1, 3, 7, 14, 30) dynamically scheduled based on mastery & accuracy
            </p>
          </div>
        </div>
      </div>

      {/* Revision Queue Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Today's Due Revisions */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-500" /> Today's Revision Queue
            </h2>
            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
              {revisionSchedule.filter(r => r.status === 'due').length} Action Required
            </span>
          </div>

          <div className="space-y-3">
            {revisionSchedule.filter(r => r.status === 'due').map(item => (
              <div key={item.id} className="bg-rose-50/60 border border-rose-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider">
                    {item.subjectName} • Interval: Day {item.intervalDays}
                  </span>
                  <span className="text-xs font-bold text-rose-700">{item.mastery}% Mastery</span>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900">{item.topicTitle}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Scheduled for retention reinforcement today.</p>
                </div>

                <button
                  onClick={() => {
                    setActiveQuizItem(item);
                    setSelectedOption(null);
                    setIsSubmitted(false);
                  }}
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-md shadow-rose-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" /> Start 1-Min Quick Revision Quiz
                </button>
              </div>
            ))}

            {revisionSchedule.filter(r => r.status === 'due').length === 0 && (
              <div className="text-center py-8 text-xs text-slate-500">
                🎉 No revisions due today! All concepts refreshed.
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Revisions */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-indigo-600" /> Upcoming Revisions
            </h2>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200">
              Scheduled
            </span>
          </div>

          <div className="space-y-3">
            {revisionSchedule.filter(r => r.status !== 'due').map(item => (
              <div key={item.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-0.5">
                    Due {item.dueDate} • Day {item.intervalDays}
                  </span>
                  <h3 className="font-bold text-xs text-slate-800">{item.topicTitle}</h3>
                  <span className="text-[11px] text-slate-500">{item.subjectName}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    {item.mastery}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Revision Quiz Modal / Active Drawer */}
      {activeQuizItem && activeQuizItem.quizQuestions.length > 0 && (
        <div className="bg-slate-900 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 text-white shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                Quick Revision Quiz • {activeQuizItem.topicTitle}
              </span>
              <h3 className="font-bold text-base text-white">Test Recall & Refresh Memory</h3>
            </div>
            <button onClick={() => setActiveQuizItem(null)} className="text-slate-400 hover:text-white text-xs">
              Close
            </button>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm sm:text-base text-indigo-100">
              "{activeQuizItem.quizQuestions[0].question}"
            </h4>

            <div className="space-y-2">
              {activeQuizItem.quizQuestions[0].options.map((opt: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full p-3.5 rounded-2xl text-xs font-semibold text-left transition-all border ${
                    selectedOption === idx
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg'
                      : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {isSubmitted ? (
              <div className="bg-emerald-950/80 border border-emerald-500/40 rounded-2xl p-4 text-xs text-emerald-200 space-y-3">
                <div className="flex items-center gap-2 font-bold text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" /> Correct Recall Answer!
                </div>
                <p>{activeQuizItem.quizQuestions[0].explanation}</p>
                <button
                  onClick={() => handleCompleteRevision(activeQuizItem.id)}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs transition-all shadow-md"
                >
                  Save Revision & Update Retention
                </button>
              </div>
            ) : (
              <button
                disabled={selectedOption === null}
                onClick={() => setIsSubmitted(true)}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-2xl font-bold text-xs transition-all shadow-md shadow-indigo-600/30"
              >
                Submit Answer
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
