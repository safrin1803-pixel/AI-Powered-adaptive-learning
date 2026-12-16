import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Mic,
  Sparkles,
  Globe,
  User,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Radio
} from 'lucide-react';
import type { Language } from '../types';
import { getTranslation } from '../services/translations';

interface NavbarProps {
  toggleMobileSidebar: () => void;
  isMobileSidebarOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ toggleMobileSidebar, isMobileSidebarOpen }) => {
  const {
    profile,
    activeLanguage,
    setActiveLanguage,
    setIsVoiceModalOpen,
    setIsPodcastModalOpen,
    userRole,
    logout,
    setActiveTab
  } = useApp();

  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMobileSidebar}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            {isMobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div
            onClick={() => setActiveTab(userRole === 'faculty' ? 'faculty' : 'dashboard')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-base bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-900 bg-clip-text text-transparent leading-tight">
                AI-POWERED
              </h1>
              <p className="text-[10px] font-bold tracking-wider text-indigo-600 uppercase">
                {getTranslation('appSubtitle', activeLanguage)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">

          {/* Language Selector */}
          <div className="flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200">
            <Globe className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-1 hidden sm:block" />
            {(['tanglish', 'ta', 'en'] as Language[]).map(lang => (
              <button
                key={lang}
                onClick={() => setActiveLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeLanguage === lang
                    ? 'bg-white text-indigo-700 shadow-sm border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang === 'tanglish' ? 'Tanglish' : lang === 'ta' ? 'தமிழ்' : 'EN'}
              </button>
            ))}
          </div>

          {/* Audio Podcast Button */}
          <button
            onClick={() => setIsPodcastModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-semibold text-xs border border-purple-200 transition-colors"
            title={getTranslation('podcastTitle', activeLanguage)}
          >
            <Radio className="w-3.5 h-3.5 text-purple-600 animate-pulse" />
            <span className="hidden lg:inline">{getTranslation('podcast', activeLanguage)}</span>
          </button>

          {/* Voice Tutor Button */}
          <button
            onClick={() => setIsVoiceModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium text-xs shadow-md shadow-indigo-500/20 transition-all hover:scale-[1.02] active:scale-95"
          >
            <Mic className="w-4 h-4 animate-pulse text-amber-300" />
            <span className="hidden md:inline">{getTranslation('voiceTutor', activeLanguage)}</span>
          </button>

          {/* User Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                {profile.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="hidden xl:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-tight">{profile.name}</p>
                <p className="text-[10px] text-slate-500 truncate max-w-[120px]">
                  {userRole === 'faculty' ? 'Senior Faculty' : 'B.Tech AI & DS'}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden xl:block" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-900">{profile.name}</p>
                  <p className="text-[11px] text-slate-500">{profile.course}</p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('profile');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                >
                  <User className="w-4 h-4 text-indigo-500" /> {getTranslation('viewProfile', activeLanguage)}
                </button>
                <button
                  onClick={() => {
                    logout();
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> {getTranslation('signOut', activeLanguage)}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
