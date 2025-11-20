import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { ProjectDetail } from './components/ProjectDetail';
import { Settings } from 'lucide-react';
import './styles/globals.css';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'project'>('landing');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  const navigateToProject = (projectId: string) => {
    setSelectedProject(projectId);
    setCurrentView('project');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setCurrentView('landing');
    setSelectedProject(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Edit Mode Toggle */}
      <button
        onClick={() => setIsEditMode(!isEditMode)}
        className="fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-colors"
        title="Toggle Edit Mode"
      >
        <Settings className="w-4 h-4" />
        <span className="text-sm">{isEditMode ? 'Exit Edit' : 'Edit Mode'}</span>
      </button>

      {currentView === 'landing' ? (
        <LandingPage onNavigateToProject={navigateToProject} isEditMode={isEditMode} />
      ) : (
        <ProjectDetail projectId={selectedProject} onNavigateHome={navigateToHome} isEditMode={isEditMode} />
      )}
    </div>
  );
}