import React from 'react';
import { useApp } from '../context/AppContext';
import type { ActiveTab } from '../context/AppContext';
import { getTranslation } from '../services/translations';
import {
  LayoutDashboard,
  BookOpen,
  HelpCircle,
  AlertTriangle,
  Bot,
  GitCommit,
  BarChart2,
  User,
  Flame,
  Award,
  GraduationCap,
  Users
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, setIsMobileOpen }) => {
  const { activeTab, setActiveTab, learningGaps, profile, userRole, activeLanguage } = useApp();

  const activeGapsCount = learningGaps.filter(g => g.status === 'active').length;

  const allNavItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: number; facultyOnly?: boolean }[] = [
    { id: 'dashboard', label: getTranslation('dashboard', activeLanguage), icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'learn', label: getTranslation('learn', activeLanguage), icon: <BookOpen className="w-5 h-5" /> },
    { id: 'notes', label: getTranslation('notes', activeLanguage), icon: <BookOpen className="w-5 h-5" /> },
    { id: 'pdf', label: getTranslation('pdf', activeLanguage), icon: <BarChart2 className="w-5 h-5" /> },
    { id: 'graph', label: getTranslation('graph', activeLanguage), icon: <GitCommit className="w-5 h-5" /> },
    { id: 'revision', label: getTranslation('revision', activeLanguage), icon: <Flame className="w-5 h-5" /> },
    { id: 'projects', label: getTranslation('projects', activeLanguage), icon: <Award className="w-5 h-5" /> },
    { id: 'quiz', label: getTranslation('quiz', activeLanguage), icon: <HelpCircle className="w-5 h-5" /> },
    {
      id: 'gaps',
      label: getTranslation('gaps', activeLanguage),
      icon: <AlertTriangle className="w-5 h-5" />,
      badge: activeGapsCount > 0 ? activeGapsCount : undefined
    },
    { id: 'tutor', label: getTranslation('tutor', activeLanguage), icon: <Bot className="w-5 h-5" /> },
    { id: 'viva', label: getTranslation('viva', activeLanguage), icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'path', label: getTranslation('path', activeLanguage), icon: <GitCommit className="w-5 h-5" /> },
    { id: 'progress', label: getTranslation('progress', activeLanguage), icon: <BarChart2 className="w-5 h-5" /> },
    { id: 'faculty', label: getTranslation('faculty', activeLanguage), icon: <Users className="w-5 h-5" />, facultyOnly: true },
    { id: 'profile', label: getTranslation('profile', activeLanguage), icon: <User className="w-5 h-5" /> },
  ];

  // Strictly filter out faculty-only menu items for students!
  const navItems = allNavItems.filter(item => !item.facultyOnly || userRole === 'faculty');

  const handleNavClick = (id: ActiveTab) => {
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] p-4 flex-shrink-0">
        <nav className="space-y-1 flex-1">
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">{getTranslation('mainMenu', activeLanguage)}</p>
          {navItems.map((item) => {
            const isActive = activeTab === item.id || 
              (item.id === 'gaps' && (activeTab === 'reteaching' || activeTab === 'practice' || activeTab === 'retest'));

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-500/20 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-white' : 'text-slate-500'}>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-amber-400 text-slate-900'
                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-amber-600 font-bold text-xs">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500 animate-bounce" />
                <span>{profile.streakDays} {getTranslation('dayStreak', activeLanguage)}</span>
              </div>
              <span className="text-[10px] bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded-full">
                {profile.overallProgress}% {getTranslation('overall', activeLanguage)}
              </span>
            </div>

            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
              <div
                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${profile.overallProgress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-600">
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-indigo-500" /> {profile.conceptsMastered} {getTranslation('mastered', activeLanguage)}
              </span>
              <span className="font-semibold text-indigo-700 capitalize">
                {userRole === 'faculty' ? getTranslation('teacher', activeLanguage) : getTranslation('student', activeLanguage)}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <div
        className={`fixed top-16 left-0 bottom-0 z-40 w-64 bg-white border-r border-slate-200 p-4 transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col justify-between ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium ${
                  isActive
                    ? 'bg-indigo-600 text-white font-semibold shadow-md'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg">
        {navItems.slice(0, 5).map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-colors ${
                isActive ? 'text-indigo-600 font-bold' : 'text-slate-500'
              }`}
            >
              {item.icon}
              <span className="text-[10px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
