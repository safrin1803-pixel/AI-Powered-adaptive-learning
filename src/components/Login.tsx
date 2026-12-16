import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { UserRole } from '../types';
import {
  Sparkles,
  ArrowRight,
  UserCheck,
  GraduationCap,
  Users,
  ShieldCheck
} from 'lucide-react';

export const Login: React.FC = () => {
  const { login, loginAsDemo, loginAsFacultyDemo } = useApp();
  const [activeRoleTab, setActiveRoleTab] = useState<UserRole>('student');
  
  const [name, setName] = useState('Safrin Nisha');
  const [email, setEmail] = useState('safrin.nisha@college.edu');
  const [password, setPassword] = useState('password123');

  const handleRoleChange = (role: UserRole) => {
    setActiveRoleTab(role);
    if (role === 'faculty') {
      setName('Dr. APJ Rajesh Kumar');
      setEmail('prof.rajesh@college.edu');
    } else {
      setName('Safrin Nisha');
      setEmail('safrin.nisha@college.edu');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      login(
        name.trim(),
        email.trim(),
        activeRoleTab === 'faculty' ? 'Senior Professor & HOD' : 'B.Tech – Artificial Intelligence and Data Science',
        activeRoleTab
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      <div className="max-w-md w-full bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl relative z-10 text-white">
        
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/30 mb-3">
            <Sparkles className="w-7 h-7" />
          </div>
          <h1 className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
            AI-POWERED
          </h1>
          <p className="text-xs font-bold text-indigo-400 tracking-widest uppercase mt-0.5">
            Educational Assistant
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Personalized EdTech Learning & Department Analytics Portal
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-700/80 mb-6">
          <button
            type="button"
            onClick={() => handleRoleChange('student')}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
              activeRoleTab === 'student'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Student Portal</span>
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('faculty')}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
              activeRoleTab === 'faculty'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4 text-amber-400" />
            <span>Teacher Portal</span>
          </button>
        </div>

        {activeRoleTab === 'student' ? (
          <div className="bg-gradient-to-r from-indigo-900/60 to-purple-900/60 border border-indigo-500/40 rounded-2xl p-4 mb-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" /> Student Profile
              </span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold border border-emerald-400/30">
                Learner View
              </span>
            </div>

            <div className="text-xs text-slate-300 space-y-1 mb-3">
              <p><strong className="text-white">Student Name:</strong> Safrin Nisha</p>
              <p><strong className="text-white">Department:</strong> B.Tech – AI & Data Science</p>
            </div>

            <button
              type="button"
              onClick={loginAsDemo}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/30 transition-all flex items-center justify-center gap-2 group"
            >
              <UserCheck className="w-4 h-4 text-indigo-200 group-hover:scale-110 transition-transform" />
              <span>Login as Safrin Nisha (Student)</span>
              <ArrowRight className="w-4 h-4 text-indigo-200 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-purple-950/80 to-slate-900/80 border border-purple-500/40 rounded-2xl p-4 mb-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Faculty Command Center
              </span>
              <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full font-bold border border-amber-400/30">
                Professor View
              </span>
            </div>

            <div className="text-xs text-slate-300 space-y-1 mb-3">
              <p><strong className="text-white">Faculty:</strong> Dr. APJ Rajesh Kumar</p>
              <p><strong className="text-white">Designation:</strong> Senior Professor & HOD</p>
            </div>

            <button
              type="button"
              onClick={loginAsFacultyDemo}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:opacity-95 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2 group"
            >
              <UserCheck className="w-4 h-4 text-purple-200 group-hover:scale-110 transition-transform" />
              <span>Login as Dr. Rajesh Kumar (Teacher)</span>
              <ArrowRight className="w-4 h-4 text-purple-200 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        <div className="relative my-4 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-700" />
          </div>
          <span className="relative px-3 bg-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            or custom credential login
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {activeRoleTab === 'faculty' ? 'Teacher / Faculty Name' : 'Student Name'}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder={activeRoleTab === 'faculty' ? 'e.g. Dr. Rajesh Kumar' : 'e.g. Safrin Nisha'}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder={activeRoleTab === 'faculty' ? 'prof.rajesh@college.edu' : 'safrin@college.edu'}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 mt-2"
          >
            <span>Login as {activeRoleTab === 'faculty' ? 'Teacher' : 'Student'}</span>
          </button>
        </form>

        <div className="mt-6 text-center text-[11px] text-slate-400 flex items-center justify-center gap-2">
          <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
          <span>Department of Artificial Intelligence & Data Science</span>
        </div>
      </div>
    </div>
  );
};
