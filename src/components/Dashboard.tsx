import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { adaptiveEngine } from '../services/adaptiveEngine';
import { WhatIfSimulatorModal } from './WhatIfSimulatorModal';
import { getTranslation } from '../services/translations';
import {
  Sparkles,
  Flame,
  TrendingUp,
  Brain,
  ArrowRight,
  Code,
  Cpu,
  BarChart3,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  CalendarClock,
  Target
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const {
    profile,
    subjects,
    setActiveTab,
    startRemedialLearning,
    setSelectedSubject,
    learningGaps,
    activeLanguage
  } = useApp();

  const [isWhatIfModalOpen, setIsWhatIfModalOpen] = useState(false);

  const isLoopsResolved = learningGaps.find(g => g.topicId === 't5')?.status === 'resolved';

  const readiness = adaptiveEngine.calculateReadinessScore(profile, subjects, learningGaps);
  const persona = adaptiveEngine.calculateLearningPersona(profile);

  const formatStatus = (st: string) => {
    if (st === 'Exam Ready') return getTranslation('statusExamReady', activeLanguage);
    if (st === 'Nearly Ready') return getTranslation('statusNearlyReady', activeLanguage);
    if (st === 'Needs Revision') return getTranslation('statusNeedsRevision', activeLanguage);
    if (st === 'At Risk') return getTranslation('statusAtRisk', activeLanguage);
    return st;
  };

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-purple-600" />;
      case 'BarChart3':
        return <BarChart3 className="w-6 h-6 text-emerald-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-amber-600" />;
      default:
        return <Code className="w-6 h-6 text-indigo-600" />;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in pb-12">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-indigo-200 text-xs font-semibold mb-3 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{getTranslation('platformBadge', activeLanguage)}</span>
            </div>
            <h1 className="font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
              {getTranslation('welcomeBack', activeLanguage)}, {profile.name}! 👋
            </h1>
            <p className="text-sm text-indigo-200 mt-1 max-w-xl">
              {getTranslation('continuingJourney', activeLanguage)} <strong className="text-white">{profile.course}</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setIsWhatIfModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs shadow-lg transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>{getTranslation('whatIfSimulator', activeLanguage)}</span>
            </button>

            <button
              onClick={() => setActiveTab('tutor')}
              className="px-4 py-2.5 rounded-2xl bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-xs shadow-lg transition-all flex items-center gap-2"
            >
              <Brain className="w-4 h-4 text-indigo-600" />
              <span>{getTranslation('askAiTutor', activeLanguage)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Primary Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Stat 1: AI Readiness Score */}
        <div className="bg-gradient-to-tr from-indigo-950 to-slate-900 border border-indigo-500/30 rounded-3xl p-5 shadow-lg text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-indigo-300">{getTranslation('aiReadinessScore', activeLanguage)}</span>
            <Target className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-400">{readiness.overall}</span>
            <span className="text-xs font-bold text-slate-400">/ 100</span>
          </div>
          <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mt-2">
            {getTranslation('status', activeLanguage)}: {formatStatus(readiness.status)}
          </span>
        </div>

        {/* Stat 2: AI Learning Persona */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">{getTranslation('learningPersona', activeLanguage)}</span>
            <Brain className="w-5 h-5 text-purple-600" />
          </div>
          <span className="text-sm font-extrabold text-slate-900 block truncate">{persona.speed} Learner</span>
          <span className="text-[11px] text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md block mt-2 truncate">
            {persona.preferredStyle}
          </span>
        </div>

        {/* Stat 3: Overall Progress */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">{getTranslation('conceptMastery', activeLanguage)}</span>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{profile.overallProgress}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-3">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${profile.overallProgress}%` }} />
          </div>
        </div>

        {/* Stat 4: Learning Streak */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">{getTranslation('learningStreak', activeLanguage)}</span>
            <Flame className="w-5 h-5 fill-amber-500 text-amber-500 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900">{profile.streakDays} {getTranslation('days', activeLanguage)}</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">{getTranslation('activeEngagement', activeLanguage)}</p>
        </div>
      </div>

      {/* Main Learning & Spaced Revision Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue Learning */}
        <div className="lg:col-span-1 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-slate-900">{getTranslation('continueLearning', activeLanguage)}</h3>
              <span className="text-xs bg-indigo-50 text-indigo-700 font-semibold px-2.5 py-1 rounded-full border border-indigo-100">
                {getTranslation('inProgress', activeLanguage)}
              </span>
            </div>

            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">Python Programming</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {getTranslation('currentTopic', activeLanguage)}: <strong className="text-slate-800">{isLoopsResolved ? 'Functions' : 'Loops'}</strong>
                </p>
              </div>
            </div>

            <div className="space-y-1 mb-4">
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span>{getTranslation('subjectProgress', activeLanguage)}</span>
                <span className="font-bold text-indigo-600">{isLoopsResolved ? '84%' : '68%'}</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${isLoopsResolved ? 84 : 68}%` }}
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('learn')}
            className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 group"
          >
            <span>{getTranslation('continueLearning', activeLanguage)}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* AI Recommendation & Today's Revision */}
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-50 via-purple-50 to-slate-50 border border-indigo-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                <Brain className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base text-slate-900">{getTranslation('aiRecommendationEngine', activeLanguage)}</h3>
              {!isLoopsResolved && (
                <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> {getTranslation('gapDetected', activeLanguage)}
                </span>
              )}
            </div>

            <div className="bg-white/90 backdrop-blur-sm border border-indigo-100 rounded-2xl p-4 shadow-sm mb-4">
              <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                {isLoopsResolved 
                  ? getTranslation('resolvedProgressMsg', activeLanguage)
                  : getTranslation('unresolvedProgressMsg', activeLanguage)
                }
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!isLoopsResolved ? (
              <>
                <button
                  onClick={() => startRemedialLearning('t5')}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{getTranslation('startRevision', activeLanguage)}</span>
                </button>
                <button
                  onClick={() => setActiveTab('revision')}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all flex items-center gap-2"
                >
                  <CalendarClock className="w-4 h-4" />
                  <span>{getTranslation('todaysRevisions', activeLanguage)}</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('learn')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>{getTranslation('startFunctions', activeLanguage)}</span>
                </button>
                <button
                  onClick={() => setActiveTab('path')}
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-xs transition-all flex items-center gap-2"
                >
                  <span>{getTranslation('viewUpdatedRoadmap', activeLanguage)}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Enrolled Subjects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-lg text-slate-900">{getTranslation('enrolledSubjects', activeLanguage)}</h2>
            <p className="text-xs text-slate-500">{getTranslation('enrolledSubDesc', activeLanguage)}</p>
          </div>
          <button
            onClick={() => setActiveTab('learn')}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            {getTranslation('viewAllSubjects', activeLanguage)} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((sub) => (
            <div
              key={sub.id}
              className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getSubjectIcon(sub.iconName)}
                  </div>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                    {sub.id === 'python' && isLoopsResolved ? 84 : sub.progress}%
                  </span>
                </div>

                <h3 className="font-bold text-base text-slate-900 mb-1">{sub.name}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 mb-4">{sub.description}</p>
              </div>

              <button
                onClick={() => {
                  setSelectedSubject(sub);
                  setActiveTab('learn');
                }}
                className="mt-5 w-full py-2.5 rounded-xl bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>{getTranslation('continueSubject', activeLanguage)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <WhatIfSimulatorModal
        isOpen={isWhatIfModalOpen}
        onClose={() => setIsWhatIfModalOpen(false)}
      />
    </div>
  );
};
