import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../services/translations';
import {
  CheckCircle2,
  AlertTriangle,
  Lock,
  Play,
  RotateCcw,
  Code,
  BookOpen,
  Sparkles,
  MessageSquare,
  Layers,
  Award
} from 'lucide-react';
import type { ConceptStatus, Topic, Language } from '../types';

export const Learn: React.FC = () => {
  const {
    subjects,
    selectedSubject,
    setSelectedSubject,
    setSelectedTopic,
    setActiveTab,
    activeLanguage,
    setActiveLanguage
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'topics' | 'summary'>('topics');
  const [expandedTopic, setExpandedTopic] = useState<Topic | null>(selectedSubject.topics[0] || null);

  const getStatusBadge = (status: ConceptStatus, score?: number) => {
    switch (status) {
      case 'completed':
      case 'mastered':
        return (
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {getTranslation('completed', activeLanguage)} ({score || 85}%)
          </span>
        );
      case 'needs-improvement':
        return (
          <span className="bg-amber-50 text-amber-800 border border-amber-300 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> {getTranslation('needsImprovement', activeLanguage)} ({score || 45}%)
          </span>
        );
      case 'in-progress':
        return (
          <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold px-2.5 py-1 rounded-full">
            {getTranslation('inProgress', activeLanguage)}
          </span>
        );
      default:
        return (
          <span className="bg-slate-100 text-slate-500 border border-slate-200 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Lock className="w-3.5 h-3.5" /> {getTranslation('locked', activeLanguage)}
          </span>
        );
    }
  };

  const handleStartTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setActiveTab('reteaching');
  };

  const handleAskAIAboutTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setActiveTab('tutor');
  };

  // Subject Performance Filter
  const strongTopics = selectedSubject.topics.filter(t => t.status === 'completed' || t.status === 'mastered' || (t.score || 0) >= 75);
  const weakTopics = selectedSubject.topics.filter(t => t.status === 'needs-improvement' || t.isWeak || (t.score || 0) < 60);

  return (
    <div className="space-y-8 animate-in fade-in pb-12">
      {/* Subject Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {subjects.map((sub) => (
          <button
            key={sub.id}
            onClick={() => {
              setSelectedSubject(sub);
              setExpandedTopic(sub.topics[0] || null);
            }}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all flex items-center gap-2 flex-shrink-0 border ${
              selectedSubject.id === sub.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>{sub.name}</span>
          </button>
        ))}
      </div>

      {/* Main Header Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <BookOpen className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">{getTranslation('subjectExplorer', activeLanguage)}</span>
              <span className="text-xs bg-indigo-50 text-indigo-800 font-semibold px-2 py-0.5 rounded-full">
                {selectedSubject.topics.filter(t => t.status === 'completed' || t.status === 'mastered').length} / {selectedSubject.topics.length} {getTranslation('mastered', activeLanguage)}
              </span>
            </div>
            <h1 className="font-extrabold text-2xl text-slate-900">{selectedSubject.name}</h1>
            <p className="text-xs text-slate-500 mt-0.5">{selectedSubject.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveSubTab('topics')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeSubTab === 'topics' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {getTranslation('curriculumTopics', activeLanguage)}
            </button>
            <button
              onClick={() => setActiveSubTab('summary')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeSubTab === 'summary' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {getTranslation('subjectSummary', activeLanguage)}
            </button>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(['tanglish', 'ta', 'en'] as Language[]).map(lang => (
              <button
                key={lang}
                onClick={() => setActiveLanguage(lang)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeLanguage === lang
                    ? 'bg-white text-indigo-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'tanglish' ? 'Tanglish' : lang === 'ta' ? 'தமிழ்' : 'English'}
              </button>
            ))}
          </div>

          <button
            onClick={() => setActiveTab('notes')}
            className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{getTranslation('generateStudyNotes', activeLanguage)}</span>
          </button>
        </div>
      </div>

      {activeSubTab === 'topics' ? (
        /* Curriculum Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {selectedSubject.topics.map((topic, index) => {
            const isLocked = topic.status === 'locked';
            const isWeak = topic.status === 'needs-improvement' || topic.isWeak;
            const isExpanded = expandedTopic?.id === topic.id;
            const details = topic.details;

            return (
              <div
                key={topic.id}
                className={`bg-white border rounded-3xl p-6 shadow-sm transition-all flex flex-col justify-between ${
                  isWeak
                    ? 'border-amber-300 ring-2 ring-amber-400/20 bg-gradient-to-br from-amber-50/40 via-white to-white'
                    : isLocked
                    ? 'border-slate-200 opacity-60'
                    : 'border-slate-200 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-slate-400">Unit 01 • Topic 0{index + 1}</span>
                    {getStatusBadge(topic.status, topic.score)}
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 mb-1">{topic.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{topic.description}</p>

                  {/* 13 DETAILED FIELDS BREAKDOWN */}
                  {isExpanded && (
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs space-y-4 mb-4 animate-in fade-in">
                      {/* Simple & Detailed Explanation */}
                      <div className="space-y-2">
                        <span className="font-bold text-indigo-700 block uppercase tracking-wider text-[10px]">
                          📖 {getTranslation('simpleExplanation', activeLanguage)} ({activeLanguage.toUpperCase()}):
                        </span>
                        <p className="text-slate-800 font-medium">
                          {details?.simpleExplanation || `${topic.title} is a core computer science topic regulating data processing and execution logic.`}
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                          {details?.detailedExplanation || topic.description}
                        </p>
                      </div>

                      {/* Real-World Analogy */}
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-950">
                        <span className="font-bold block mb-0.5">💡 {getTranslation('realWorldAnalogy', activeLanguage)}:</span>
                        <p className="italic">
                          {details?.analogy || (topic.title.includes('Loop')
                            ? 'Think of a supermarket billing scanner scanning each item in your cart one by one until empty!'
                            : topic.title.includes('Attention')
                            ? 'Like a teacher highlighting matching keywords across an entire page with different colored markers at once!'
                            : 'Think of labeled drawers in a filing cabinet holding specific item types.')}
                        </p>
                      </div>

                      {/* Key Points */}
                      {details?.keyPoints && (
                        <div>
                          <span className="font-bold text-slate-800 block mb-1">🎯 {getTranslation('keyPoints', activeLanguage)}:</span>
                          <ul className="space-y-1 text-slate-700">
                            {details.keyPoints.map((kp, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 flex-shrink-0" />
                                <span>{kp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Advantages & Disadvantages */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl text-[11px] text-emerald-900 font-medium">
                          ✓ <strong>{getTranslation('pros', activeLanguage)}:</strong> {details?.advantages?.[0] || 'Modular & efficient'}
                        </div>
                        <div className="bg-rose-50 border border-rose-200 p-2.5 rounded-xl text-[11px] text-rose-900 font-medium">
                          ⚠ <strong>{getTranslation('cons', activeLanguage)}:</strong> {details?.disadvantages?.[0] || 'Requires boundary validation'}
                        </div>
                      </div>

                      {/* Common Mistakes & Exam Points */}
                      <div className="space-y-2">
                        <span className="font-bold text-slate-800 block">📝 {getTranslation('examFocus', activeLanguage)} & {getTranslation('commonMistake', activeLanguage)}:</span>
                        <div className="bg-white border border-slate-200 rounded-xl p-2.5 text-[11px] text-slate-700 space-y-1">
                          <div>• <strong>{getTranslation('examFocus', activeLanguage)}:</strong> {details?.examPoints?.[0] || 'Explain syntax & derive time complexity'}</div>
                          <div className="text-rose-600">• <strong>{getTranslation('commonMistake', activeLanguage)}:</strong> {details?.commonMistakes?.[0] || 'Off-by-one boundary index errors'}</div>
                        </div>
                      </div>

                      {/* Quick Revision */}
                      <div className="bg-indigo-900 text-white rounded-xl p-3 text-[11px]">
                        ⚡ <strong>{getTranslation('quickRevision', activeLanguage)}:</strong> {details?.quickRevision || `Recap: ${topic.title} manages logical execution in ${selectedSubject.name}.`}
                      </div>

                      {/* Ask AI Button */}
                      <button
                        onClick={() => handleAskAIAboutTopic(topic)}
                        className="w-full py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-800 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
                        <span>{getTranslation('askAiAboutTopic', activeLanguage)} {topic.title}</span>
                      </button>
                    </div>
                  )}

                  <div className="space-y-1 mb-4">
                    <div className="flex justify-between text-[11px] font-medium text-slate-500">
                      <span>{getTranslation('topicMastery', activeLanguage)}</span>
                      <span className="font-bold text-slate-700">{topic.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isWeak ? 'bg-amber-500' : 'bg-indigo-600'
                        }`}
                        style={{ width: `${topic.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setExpandedTopic(isExpanded ? null : topic)}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    {isExpanded ? getTranslation('hideDetails', activeLanguage) : getTranslation('viewDeepAnalysis', activeLanguage)}
                  </button>

                  <button
                    disabled={isLocked}
                    onClick={() => handleStartTopic(topic)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isWeak
                        ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-500/20'
                        : isLocked
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20'
                    }`}
                  >
                    {isWeak ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" /> {getTranslation('reteachTopic', activeLanguage)}
                      </>
                    ) : isLocked ? (
                      <>
                        <Lock className="w-3.5 h-3.5" /> {getTranslation('locked', activeLanguage)}
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" /> {getTranslation('startLesson', activeLanguage)}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* FEATURE - SUBJECT SUMMARY SECTION */
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 animate-in fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
                Personalized Performance Analytics
              </span>
              <h2 className="font-extrabold text-xl text-slate-900">{selectedSubject.name} — Executive AI Summary</h2>
            </div>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 font-bold rounded-full text-xs border border-indigo-200">
              Personalized Report
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Strong Concepts */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-3">
              <h3 className="font-extrabold text-sm text-emerald-950 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" /> {getTranslation('strongMasteredConcepts', activeLanguage)}
              </h3>
              {strongTopics.length > 0 ? (
                <div className="space-y-2">
                  {strongTopics.map(t => (
                    <div key={t.id} className="bg-white border border-emerald-200 rounded-xl p-3 text-xs flex items-center justify-between">
                      <span className="font-bold text-slate-800">{t.title}</span>
                      <span className="font-black text-emerald-600">{t.progress || 90}%</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500">{getTranslation('completeLessonsToPopulate', activeLanguage)}</p>
              )}
            </div>

            {/* Topics Requiring Revision */}
            <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 space-y-3">
              <h3 className="font-extrabold text-sm text-amber-950 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" /> {getTranslation('topicsRequiringRevision', activeLanguage)}
              </h3>
              {weakTopics.length > 0 ? (
                <div className="space-y-2">
                  {weakTopics.map(t => (
                    <div key={t.id} className="bg-white border border-amber-300 rounded-xl p-3 text-xs flex items-center justify-between">
                      <span className="font-bold text-slate-800">{t.title}</span>
                      <span className="font-black text-amber-600">{t.score || t.progress}%</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-emerald-600 font-bold">{getTranslation('noWeakConcepts', activeLanguage)}</p>
              )}
            </div>
          </div>

          {/* Unit-Wise Summary Checklist */}
          <div className="space-y-3 border-t border-slate-100 pt-4">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600" /> {getTranslation('frequentlyTestedChecklist', activeLanguage)}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-1">
                <span className="font-bold text-indigo-700 block">1. Syntax & Core Logic</span>
                <p className="text-slate-600">Review reserved keywords, parameter passing, and default arguments.</p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-1">
                <span className="font-bold text-purple-700 block">2. Edge Case Boundaries</span>
                <p className="text-slate-600">Verify range(start, stop) bounds and off-by-one index conditions.</p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-1">
                <span className="font-bold text-emerald-700 block">3. Time & Space Complexity</span>
                <p className="text-slate-600">Derive Big-O bounds for linear O(N) vs quadratic O(N^2) iterations.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

