import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  Globe,
  Flame,
  RotateCcw,
  CheckCircle2,
  Key,
  ExternalLink,
  Check
} from 'lucide-react';
import type { Language } from '../types';

export const Profile: React.FC = () => {
  const {
    profile,
    activeLanguage,
    setActiveLanguage,
    resetDemoData,
    geminiApiKey,
    setGeminiApiKey,
    addToast
  } = useApp();

  const [keyInput, setKeyInput] = useState(geminiApiKey || '');

  const handleSaveKey = (e: React.FormEvent) => {
    e.preventDefault();
    setGeminiApiKey(keyInput.trim());
    if (keyInput.trim()) {
      addToast('Gemini API Connected! 🚀', 'ChatGPT Live Mode active across all features.', 'success');
    } else {
      addToast('Key Removed', 'Reverted to offline intelligent academic engine.', 'info');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in pb-12">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-purple-500 to-indigo-600 font-black text-3xl flex items-center justify-center shadow-xl border-4 border-white/20">
            {profile.name.substring(0, 2).toUpperCase()}
          </div>

          <div className="text-center sm:text-left space-y-1">
            <h1 className="font-extrabold text-2xl sm:text-3xl text-white">{profile.name}</h1>
            <p className="text-xs sm:text-sm text-indigo-200 flex items-center justify-center sm:justify-start gap-1.5">
              <GraduationCap className="w-4 h-4 text-purple-400" /> {profile.course}
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-3 py-1 rounded-full">
                Level: {profile.level}
              </span>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {profile.streakDays} Day Streak
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Language Preferences */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 text-indigo-600">
            <Globe className="w-5 h-5" />
            <h3 className="font-bold text-lg text-slate-900">Preferred Interaction Language</h3>
          </div>
          <p className="text-xs text-slate-500 mb-6">
            Choose the language for AI explanations, podcasts, voice tutor, and remedial re-teaching modules.
          </p>

          <div className="space-y-3">
            {[
              { id: 'tanglish', title: 'Tanglish (Tamil + English)', desc: 'Natural spoken Tamil written in English alphabet.' },
              { id: 'ta', title: 'தமிழ் (Tamil)', desc: 'Pure Tamil explanations with English technical terms.' },
              { id: 'en', title: 'English', desc: 'Standard academic and technical English.' }
            ].map(lang => (
              <button
                key={lang.id}
                onClick={() => setActiveLanguage(lang.id as Language)}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                  activeLanguage === lang.id
                    ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 font-bold shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                }`}
              >
                <div>
                  <h4 className="font-bold text-sm">{lang.title}</h4>
                  <p className="text-xs text-slate-500 font-normal mt-0.5">{lang.desc}</p>
                </div>
                {activeLanguage === lang.id && <CheckCircle2 className="w-5 h-5 text-indigo-600 flex-shrink-0" />}
              </button>
            ))}
          </div>
        </div>

        {/* Platform Settings & API Key */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-indigo-600">
              <Key className="w-5 h-5" />
              <h3 className="font-bold text-lg text-slate-900">Live AI & Platform Settings</h3>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Connect your free Google Gemini API key to activate live ChatGPT-grade answers for any question on earth.
            </p>

            <form onSubmit={handleSaveKey} className="space-y-3 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700">Google Gemini API Key:</label>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-indigo-600 hover:text-indigo-800 font-bold underline inline-flex items-center gap-1"
                >
                  Get Free Key <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <input
                type="password"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="Paste AIzaSy... key here"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Key</span>
                </button>
                {geminiApiKey && (
                  <button
                    type="button"
                    onClick={() => {
                      setKeyInput('');
                      setGeminiApiKey('');
                    }}
                    className="py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs transition-colors"
                  >
                    Disconnect
                  </button>
                )}
              </div>
            </form>

            <button
              onClick={resetDemoData}
              className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-slate-600" />
              <span>Reset Learning Data to Baseline</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
