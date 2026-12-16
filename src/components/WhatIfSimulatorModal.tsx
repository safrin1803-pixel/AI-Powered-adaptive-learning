import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { adaptiveEngine } from '../services/adaptiveEngine';
import { X, Sparkles, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';

interface WhatIfSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhatIfSimulatorModal: React.FC<WhatIfSimulatorModalProps> = ({ isOpen, onClose }) => {
  const { startRemedialLearning } = useApp();
  const [remedialType, setRemedialType] = useState<'Retest' | 'Practice' | 'StudyNotes'>('Retest');
  const currentMastery = 45; // Python Loops current weak mastery

  if (!isOpen) return null;

  const simulation = adaptiveEngine.calculateWhatIfImprovement(currentMastery, remedialType);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-indigo-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl text-white relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">What-If Learning Simulator</h3>
              <p className="text-xs text-indigo-300">Simulate expected mastery boost post-remediation</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Simulator Controls */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">
              Select Simulated Action:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Retest', 'Practice', 'StudyNotes'] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setRemedialType(type)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                    remedialType === type
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow-md'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  {type === 'Retest' ? 'Re-Test Quiz' : type === 'Practice' ? 'Practice Mode' : 'Study Notes'}
                </button>
              ))}
            </div>
          </div>

          {/* Simulation Output Card */}
          <div className="bg-gradient-to-r from-indigo-950/80 via-purple-950/80 to-slate-950/80 border border-indigo-500/30 rounded-3xl p-6 text-center space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-400 block">
              Estimated Expected Mastery Boost
            </span>

            <div className="flex items-center justify-center gap-6">
              <div>
                <span className="text-xs text-slate-400 block font-semibold">Current Score</span>
                <span className="text-3xl font-black text-rose-400">{simulation.currentMastery}%</span>
              </div>

              <TrendingUp className="w-8 h-8 text-emerald-400 animate-bounce" />

              <div>
                <span className="text-xs text-slate-400 block font-semibold">Estimated Score</span>
                <span className="text-3xl font-black text-emerald-400">{simulation.estimatedMastery}%</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 text-xs text-slate-300">
              Expected Improvement Range: <span className="font-extrabold text-amber-300">{simulation.expectedImprovementRange}</span>
            </div>
          </div>

          {/* Explicit Disclaimer Label */}
          <div className="bg-amber-950/40 border border-amber-800/40 rounded-2xl p-3 text-[11px] text-amber-200 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Note:</strong> This is an <em>estimated improvement model</em> based on historical learning curves, not a guaranteed prediction.
            </span>
          </div>

          {/* Action Button */}
          <button
            onClick={() => {
              onClose();
              startRemedialLearning('t5');
            }}
            className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl font-bold text-xs shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
          >
            <span>Launch Remedial Module Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
