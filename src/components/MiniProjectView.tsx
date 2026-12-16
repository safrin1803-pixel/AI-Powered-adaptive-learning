import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { geminiService } from '../services/gemini';
import {
  FolderGit2,
  Sparkles,
  CheckCircle2,
  Code,
  HelpCircle
} from 'lucide-react';
import type { MiniProject } from '../types';

export const MiniProjectView: React.FC = () => {
  const { selectedSubject, addToast, triggerConfetti } = useApp();
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [currentProject, setCurrentProject] = useState<MiniProject>(() =>
    geminiService.generateMiniProject(selectedSubject.name, 'Python Loops & Lists', 'Intermediate')
  );
  const [activeTaskStep, setActiveTaskStep] = useState(1);

  const handleGenerateNewProject = () => {
    const proj = geminiService.generateMiniProject(selectedSubject.name, selectedSubject.currentTopic || 'Data Structures', difficulty);
    setCurrentProject(proj);
    setActiveTaskStep(1);
    addToast('Mini Project Generated! 🚀', `Loaded ${proj.title}.`, 'success');
  };

  const handleCompleteProject = () => {
    setCurrentProject(prev => ({ ...prev, completed: true }));
    triggerConfetti();
    addToast('Mini Project Completed! 🎉', 'Practical implementation score added to your AI Readiness Report.', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white flex items-center justify-center shadow-lg border border-white/20">
            <FolderGit2 className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-purple-200 text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              Guided Hands-on Project Generator
            </div>
            <h1 className="font-extrabold text-2xl text-white">AI Mini Project Generator</h1>
            <p className="text-xs text-purple-200">
              Transform theory into practice with guided tasks, datasets, hints, and viva questions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as any)}
            className="p-2.5 bg-black/40 border border-white/20 rounded-xl text-xs font-semibold text-white focus:outline-none"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <button
            onClick={handleGenerateNewProject}
            className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-md shadow-purple-600/30"
          >
            <Sparkles className="w-4 h-4 text-amber-300" /> Generate Project
          </button>
        </div>
      </div>

      {/* Main Project Overview Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
              {currentProject.subjectName} • {currentProject.difficulty} Level
            </span>
            <h2 className="font-extrabold text-xl text-slate-900">{currentProject.title}</h2>
          </div>

          {currentProject.completed ? (
            <span className="px-4 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Project Completed
            </span>
          ) : (
            <button
              onClick={handleCompleteProject}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-2xl shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" /> Mark Project Completed
            </button>
          )}
        </div>

        {/* Problem Statement & Objective */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Problem Statement</span>
            <p className="text-xs text-slate-600 leading-relaxed">{currentProject.problemStatement}</p>
          </div>

          <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-4 space-y-1">
            <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider block">Learning Objective</span>
            <p className="text-xs text-indigo-950 leading-relaxed">{currentProject.objective}</p>
          </div>
        </div>

        {/* Guided Step-by-Step Tasks */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
            <Code className="w-5 h-5 text-indigo-600" /> Step-by-Step Implementation Tasks
          </h3>

          <div className="space-y-3">
            {currentProject.tasks.map((task) => (
              <div
                key={task.step}
                className={`border rounded-2xl p-4 transition-all ${
                  activeTaskStep === task.step
                    ? 'border-indigo-500 bg-indigo-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                      {task.step}
                    </span>
                    <h4 className="font-bold text-xs sm:text-sm text-slate-900">{task.title}</h4>
                  </div>
                  <button
                    onClick={() => setActiveTaskStep(task.step)}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    {activeTaskStep === task.step ? 'Active Step' : 'View Task'}
                  </button>
                </div>

                <p className="text-xs text-slate-600 pl-8 leading-relaxed mb-3">{task.description}</p>

                <div className="pl-8 bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-950 flex items-center gap-2">
                  💡 <strong>Guided Hint:</strong> {task.hint}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expected Output & Viva Questions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-2">
              Expected Output Console Log
            </span>
            <pre className="text-xs font-mono text-emerald-400 whitespace-pre-line leading-relaxed">
              {currentProject.expectedOutput}
            </pre>
          </div>

          <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 space-y-2">
            <span className="text-xs font-bold text-purple-900 uppercase tracking-wider flex items-center gap-1.5 mb-1">
              <HelpCircle className="w-4 h-4 text-purple-600" /> Viva Questions for this Project
            </span>
            {currentProject.vivaQuestions.map((q, idx) => (
              <div key={idx} className="text-xs text-purple-950 bg-white border border-purple-200 rounded-xl p-2.5">
                ❓ {q}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
