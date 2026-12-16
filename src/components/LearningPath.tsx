import React from 'react';
import { useApp } from '../context/AppContext';
import {
  CheckCircle2,
  AlertTriangle,
  Lock,
  RotateCcw,
  Sparkles,
  GitCommit,
  ArrowRight
} from 'lucide-react';
import type { ConceptStatus } from '../types';

export const LearningPath: React.FC = () => {
  const { learningPath, startRemedialLearning, setActiveTab } = useApp();

  const getStatusIcon = (status: ConceptStatus, isWeak?: boolean) => {
    if (isWeak || status === 'needs-improvement') {
      return (
        <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 ring-4 ring-amber-100 animate-pulse">
          <AlertTriangle className="w-5 h-5" />
        </div>
      );
    }

    switch (status) {
      case 'completed':
      case 'mastered':
        return (
          <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        );
      case 'in-progress':
        return (
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30 ring-4 ring-indigo-100">
            <Sparkles className="w-5 h-5 animate-spin-slow" />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-2xl bg-slate-200 text-slate-400 flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
        );
    }
  };

  const getStatusBadge = (status: ConceptStatus, isWeak?: boolean) => {
    if (isWeak || status === 'needs-improvement') {
      return (
        <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Needs Improvement ⚠️
        </span>
      );
    }

    switch (status) {
      case 'completed':
      case 'mastered':
        return (
          <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Completed ✓
          </span>
        );
      case 'in-progress':
        return (
          <span className="bg-indigo-100 text-indigo-800 border border-indigo-300 text-xs font-bold px-3 py-1 rounded-full">
            ● Current Node
          </span>
        );
      default:
        return (
          <span className="bg-slate-100 text-slate-500 border border-slate-200 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
            <Lock className="w-3.5 h-3.5" /> Locked 🔒
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in pb-12">
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-indigo-200 text-xs font-bold mb-2">
            <GitCommit className="w-3.5 h-3.5" />
            <span>Adaptive AI Learning Path</span>
          </div>
          <h1 className="font-extrabold text-2xl sm:text-3xl text-white">
            Personalized Python Roadmap
          </h1>
          <p className="text-xs sm:text-sm text-indigo-200 mt-1 max-w-xl">
            This learning path adapts dynamically based on your quiz performance and remedial re-test scores.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('quiz')}
          className="px-5 py-2.5 rounded-2xl bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-xs shadow-lg transition-all flex items-center gap-2 self-start md:self-auto"
        >
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span>Take Adaptive Quiz</span>
        </button>
      </div>

      <div className="max-w-3xl mx-auto space-y-6 relative">
        <div className="absolute top-8 bottom-8 left-9 w-1 bg-gradient-to-b from-emerald-400 via-indigo-500 to-slate-200 rounded-full pointer-events-none" />

        {learningPath.map((node, index) => {
          const isWeak = node.isWeak || node.status === 'needs-improvement';
          const isLocked = node.status === 'locked';

          return (
            <div
              key={node.id}
              className={`relative flex items-start gap-6 bg-white border rounded-3xl p-6 shadow-sm transition-all ${
                isWeak
                  ? 'border-amber-400 ring-2 ring-amber-400/20 bg-gradient-to-r from-amber-50/50 via-white to-white'
                  : isLocked
                  ? 'border-slate-200 opacity-60'
                  : 'border-slate-200 hover:shadow-md'
              }`}
            >
              <div className="relative z-10 flex-shrink-0">
                {getStatusIcon(node.status, node.isWeak)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Node {index + 1}
                  </span>
                  {getStatusBadge(node.status, node.isWeak)}
                </div>

                <h3 className="font-bold text-lg text-slate-900">{node.title}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{node.subtitle}</p>

                {isWeak && (
                  <div className="mt-4 pt-3 border-t border-amber-200 flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-amber-800">
                      ⚠️ Learning gap detected. Remedial learning recommended.
                    </p>
                    <button
                      onClick={() => startRemedialLearning(node.topicId || 't5')}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Start Reteaching
                    </button>
                  </div>
                )}

                {node.status === 'in-progress' && !isWeak && (
                  <div className="mt-4 pt-3 border-t border-indigo-100 flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-indigo-700">
                      ● Active focus topic.
                    </p>
                    <button
                      onClick={() => setActiveTab('learn')}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-1.5"
                    >
                      <span>Continue Topic</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
