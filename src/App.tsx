import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { Learn } from './components/Learn';
import { AIQuiz } from './components/AIQuiz';
import { LearningGaps } from './components/LearningGaps';
import { AIChatTutor } from './components/AIChatTutor';
import { AIReteaching } from './components/AIReteaching';
import { PracticeMode } from './components/PracticeMode';
import { ReTestMode } from './components/ReTestMode';
import { LearningPath } from './components/LearningPath';
import { Progress } from './components/Progress';
import { Profile } from './components/Profile';
import { AIMockViva } from './components/AIMockViva';
import { FacultyDashboard } from './components/FacultyDashboard';
import { VoiceTutorModal } from './components/VoiceTutorModal';
import { AudioPodcastModal } from './components/AudioPodcastModal';
import { ToastContainer } from './components/ToastContainer';

// NEW ADAPTIVE EXTENSION VIEWS
import { StudyNotesView } from './components/StudyNotesView';
import { PDFSummarizerView } from './components/PDFSummarizerView';
import { KnowledgeGraphView } from './components/KnowledgeGraphView';
import { SpacedRevisionView } from './components/SpacedRevisionView';
import { MiniProjectView } from './components/MiniProjectView';

const MainAppContent: React.FC = () => {
  const { isLoggedIn, activeTab, isPodcastModalOpen, setIsPodcastModalOpen } = useApp();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  if (!isLoggedIn) {
    return <Login />;
  }

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'learn':
        return <Learn />;
      case 'notes':
        return <StudyNotesView />;
      case 'pdf':
        return <PDFSummarizerView />;
      case 'graph':
        return <KnowledgeGraphView />;
      case 'revision':
        return <SpacedRevisionView />;
      case 'projects':
        return <MiniProjectView />;
      case 'quiz':
        return <AIQuiz />;
      case 'gaps':
        return <LearningGaps />;
      case 'tutor':
        return <AIChatTutor />;
      case 'reteaching':
        return <AIReteaching />;
      case 'practice':
        return <PracticeMode />;
      case 'retest':
        return <ReTestMode />;
      case 'viva':
        return <AIMockViva />;
      case 'faculty':
        return <FacultyDashboard />;
      case 'path':
        return <LearningPath />;
      case 'progress':
        return <Progress />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Main Navbar */}
      <Navbar
        isMobileSidebarOpen={isMobileSidebarOpen}
        toggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      {/* Main Body Layout */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Left Sidebar */}
        <Sidebar
          isMobileOpen={isMobileSidebarOpen}
          setIsMobileOpen={setIsMobileSidebarOpen}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-full">
          {renderActiveTabContent()}
        </main>
      </div>

      {/* Global Modals & Notifications */}
      <VoiceTutorModal />
      <AudioPodcastModal
        isOpen={isPodcastModalOpen}
        onClose={() => setIsPodcastModalOpen(false)}
      />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
