import { Hero } from './Hero';
import { About } from './About';
import { Work } from './Work';
import { Contact } from './Contact';

interface LandingPageProps {
  onNavigateToProject: (projectId: string) => void;
  isEditMode: boolean;
}

export function LandingPage({ onNavigateToProject, isEditMode }: LandingPageProps) {
  return (
    <div>
      <Hero />
      <About />
      <Work onNavigateToProject={onNavigateToProject} isEditMode={isEditMode} />
      <Contact />
    </div>
  );
}