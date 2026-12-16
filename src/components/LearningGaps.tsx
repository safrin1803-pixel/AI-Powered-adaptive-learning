import React from 'react';
import { useApp } from '../context/AppContext';
import { adaptiveEngine } from '../services/adaptiveEngine';
import {
  AlertTriangle,
  CheckCircle2,
  Brain,
  RotateCcw,
  ArrowRight,
  BarChart2,
  ShieldAlert,
  Award
} from 'lucide-react';

export const LearningGaps: React.FC = () => {
  const { learningGaps, startRemedialLearning, setActiveTab } = useApp();

  const activeGaps = learningGaps.filter(g => g.status === 'active');
  const resolvedGaps = learningGaps.filter(g => g.status === 'resolved');

  const topicScores = [
    { name: 'Python Basics', score: 85, status: 'Strong', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { name: 'Variables', score: 90, status: 'Strong', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    {
      name: 'Loops',
      score: learningGaps.find(g => g.topicId === 't5')?.score || 45,
      status: learningGaps.find(g => g.topicId === 't5')?.status === 'resolved' ? 'Mastered ✓' : 'Needs Improvement',
      color: learningGaps.find(g => g.topicId === 't5')?.status === 'resolved'
        ? 'text-emerald-600 bg-emerald-50 border-emerald-200'
        : 'text-amber-800 bg-amber-50 border-amber-300'
    },
    { name: 'Functions', score: 52, status: 'Needs Improvement', color: 'text-amber-800 bg-amber-50 border-amber-300' },
    { name: 'Lists', score: 78, status: 'Good', color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in pb-12">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-bold mb-3">
              <Brain className="w-3.5 h-3.5" />
              <span>AI Root-Cause Learning Gap Engine</span>
            </div>
            <h1 className="font-extrabold text-2xl sm:text-3xl text-white">
              ROOT-CAUSE LEARNING GAP DIAGNOSTICS
            </h1>
            <p className="text-xs sm:text-sm text-indigo-200 mt-1 max-w-xl">
              Engineered diagnosis tracking WHY concepts are weak and isolating root prerequisite failures.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center">
            <span className="text-xs text-indigo-200 font-medium">Active Gaps Detected</span>
            <div className="text-3xl font-black text-amber-300 mt-0.5">{activeGaps.length}</div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h2 className="font-bold text-base text-slate-900 mb-4 flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-indigo-600" />
          <span>Topic Diagnostic Scores</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {topicScores.map((item) => (
            <div
              key={item.name}
              className={`p-4 rounded-2xl border flex flex-col justify-between ${item.color}`}
            >
              <div>
                <span className="text-[11px] font-semibold text-slate-500 uppercase">{item.name}</span>
                <div className="text-2xl font-black mt-1">{item.score}%</div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200/50 flex items-center justify-between text-[11px] font-bold">
                <span>Status:</span>
                <span>{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeGaps.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-500" />
            <h2 className="font-bold text-lg text-slate-900">
              Root Cause Diagnostics ({activeGaps.length} Active Gaps)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeGaps.map((gap) => {
              const rootCause = gap.rootCause || adaptiveEngine.detectRootCause(gap.topicId, gap.topicName);

              return (
                <div
                  key={gap.id}
                  className="bg-white border-2 border-amber-300 rounded-3xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Weak Topic Detected
                      </span>
                      <span className="text-2xl font-black text-amber-600">{gap.score}%</span>
                    </div>

                    <h3 className="font-bold text-xl text-slate-900 mb-1">{gap.topicName}</h3>
                    <p className="text-xs text-indigo-600 font-semibold mb-4">{gap.subjectName}</p>

                    {/* ROOT CAUSE PIPELINE VISUALIZATION */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white space-y-3 mb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 block">
                        Root-Cause Failure Analysis Pipeline
                      </span>

                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-indigo-900 text-indigo-200 font-bold text-[10px]">ROOT CONCEPT</span>
                          <span className="text-slate-300 font-medium">{rootCause.rootConcept}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-rose-900 text-rose-200 font-bold text-[10px]">WEAK CONCEPT</span>
                          <span className="text-rose-300 font-medium">{rootCause.weakConcept}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-amber-900 text-amber-200 font-bold text-[10px]">ERROR PATTERN</span>
                          <span className="text-amber-200 font-medium">{rootCause.errorPattern}</span>
                        </div>

                        <div className="flex items-center gap-2 border-t border-slate-800 pt-2 mt-1">
                          <span className="px-2 py-0.5 rounded bg-emerald-900 text-emerald-200 font-bold text-[10px]">REMEDIAL CONTENT</span>
                          <span className="text-emerald-300 font-medium">{rootCause.remedialContent}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => startRemedialLearning(gap.topicId)}
                    className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Launch Root-Cause Remedial Module</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {resolvedGaps.length > 0 && (
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-500" />
            <h2 className="font-bold text-lg text-slate-900">
              Resolved Learning Gaps 🎉
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resolvedGaps.map((gap) => (
              <div
                key={gap.id}
                className="bg-emerald-50/60 border-2 border-emerald-300 rounded-3xl p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Mastered ✓
                    </span>
                    <div className="text-right">
                      <span className="text-2xl font-black text-emerald-700">{gap.score}%</span>
                      <span className="text-[10px] text-emerald-600 font-bold block">
                        Was: {gap.previousScore}% (+{gap.score - (gap.previousScore || 0)}%)
                      </span>
                    </div>
                  </div>

                  <h3 className="font-bold text-xl text-slate-900 mb-1">{gap.topicName}</h3>
                  <p className="text-xs text-emerald-700 font-semibold mb-2">Resolved: {gap.resolvedDate}</p>

                  <p className="text-xs text-slate-600 bg-white/80 p-3 rounded-xl border border-emerald-200">
                    Root-cause gap resolved through targeted reteaching, practice, and re-test score boost!
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('path')}
                  className="mt-4 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>View Updated Roadmap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
