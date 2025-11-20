import { ArrowLeft, ExternalLink, Figma, Upload } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useRef } from 'react';

interface ProjectDetailProps {
  projectId: string | null;
  onNavigateHome: () => void;
  isEditMode: boolean;
}

const projectData = {
  'Event-Space-Yield-Optimizer': {
    title: 'Event Space Yield Optimizer',
    category: 'Mobile App Design',
    brief: 'YieldMax is a sophisticated desktop CRM for a large hotel chain\'s sales department. It manages B2B leads (corporate events, conferences), tracks room block and venue inventory status, and provides advanced data visualization for yield optimization. The software must enable Sales Directors to determine ideal pricing for venues based on seasonal demand, client history, and anticipated non-room revenue, maximizing profitability.',
    problem: 'Sales Directors at large hotel chains lack a unified, analytical tool to dynamically manage group sales inventory (venue spaces and room blocks) and B2B leads. This results in sub-optimal pricing decisions, failure to accurately anticipate non-room revenue, and difficulty maximizing profitability based on seasonal demand and client history. The complex sales processes and disconnected data hinder the ability to efficiently quote and block inventory, leading to missed revenue opportunities and operational inefficiencies',
    solution: 'A sophisticated desktop CRM featuring advanced data visualization and interactive inventory management. The solution must enable Sales Directors to determine ideal pricing for venues by integrating real-time inventory status, historical client data, seasonal demand, and anticipated non-room revenue. Key components include an Interactive Venue Map for dynamic blocking and a Yield Projection Graph for testing pricing strategies',
    figmaUrl: 'https://www.figma.com/proto/yZWVxt7iHH7vyS9pxrDP2R/Untitled?node-id=0-1&t=t2wrMwbpG8mN3qml-1',
   
    screens: [
      'https://ik.imagekit.io/atldqlsre/Clients%20(1).png',
      'https://ik.imagekit.io/atldqlsre/Pipeline%20(3).png', 
      'https://ik.imagekit.io/atldqlsre/Yield%20analysis%20(1).png',
      'https://ik.imagekit.io/atldqlsre/Venue%20Map%20(1).png',
    ],
  },
  'breva-luggage-website': {
    title: 'The Breva Luggage Website',
    category: 'Website & Mobile Design',
    brief: 'Create a modern e-commerce website for Breva Luggage, a premium luggage brand targeting business travelers and adventure enthusiasts. The site needed to showcase products beautifully while providing an intuitive shopping experience.',
    problem: 'Online luggage shoppers struggle to assess product quality, size, and durability through traditional e-commerce sites. High return rates and customer uncertainty lead to lost sales and decreased brand trust.',
    solution: 'A responsive website featuring 360° product views, AR try-before-you-buy functionality, detailed size comparisons, customer review integration, and a streamlined checkout process. The design emphasizes premium brand positioning while maintaining accessibility.',
    figmaUrl: 'https://www.figma.com/proto/sraDHsa5blzht0jVvwhuLw/Untitled?node-id=0-1&t=gyTMAyFHwOHvPDfP-1',
    
    screens: [
      'https://ik.imagekit.io/atldqlsre/Collection%20(1).png',
      'https://ik.imagekit.io/atldqlsre/Add%20mini%20black%20to%20cart%20(2).png',
      'https://ik.imagekit.io/atldqlsre/address%20checkout%20(1).png',
      'https://ik.imagekit.io/atldqlsre/Growing%20Industrial%20set%20(1).png',
    ],
  },
  'local-ui-profile': {
    title: 'Local Lit Finder by Indie Book Guild',
    category: 'Mobile App Design',
    brief: 'Design a mobile app that connects readers with local independent bookstores and authors. The app needed to promote local literary communities while providing personalized book recommendations.',
    problem: 'Book lovers struggle to discover independent bookstores and local author events in their area. Independent bookstores face competition from major retailers and lack digital presence to engage customers.',
    solution: 'A location-based mobile app with interactive maps, event calendars, personalized book recommendations, in-app purchases supporting local stores, and social features connecting readers with similar interests.',
    figmaUrl: 'https://www.figma.com/proto/ysV639HWFhsdJrZgDch7Hi/Untitled?node-id=0-1&t=IV8xwxVocPrLBaUZ-1',
    liveUrl: 'https://local-lit-demo.netlify.app',
    screens: [
      'https://ik.imagekit.io/atldqlsre/Home%20(4).png',
      'https://ik.imagekit.io/atldqlsre/Mystery.png',
      'https://ik.imagekit.io/atldqlsre/Events.png',
      'https://ik.imagekit.io/atldqlsre/Book%20inventory.png',
    ],
  },
  'bartender-ltd-team': {
    title: 'Bartender LTD',
    category: 'Website Design',
    brief: 'Design a professional website for Bartender LTD, a craft cocktail training and consulting company. The site needed to attract both aspiring bartenders and hospitality businesses.',
    problem: 'Bartending training services lack professional online presence, making it difficult for potential students and businesses to find quality training programs. Existing sites fail to showcase expertise and course offerings effectively.',
    solution: 'A modern, visually rich website with course catalogs, instructor profiles, booking system, student testimonials, and portfolio of consulting work. The design balances professionalism with creative cocktail culture.',
    figmaUrl: 'https://www.figma.com/proto/xPbllOqJ0LW0xH6uLi4LXM/Bartendr-LTD?node-id=0-1&t=kohOUCGxwkrHDGQw-1',
    liveUrl: 'https://bartender-ltd-demo.netlify.app',
    screens: [
      'https://ik.imagekit.io/atldqlsre/Cart%20Pop%20Up.png',
      'https://ik.imagekit.io/atldqlsre/Shop%20the%20cocktail.png',
      'https://ik.imagekit.io/atldqlsre/Build%20Your%20Case%20Pop%20Up.png',
      'https://ik.imagekit.io/atldqlsre/Shop%20the%20cocktail.png',
    ],
  },
};

const designThinkingStages = [
  {
    title: 'Empathize',
    description: 'Persona Development for the Sales Director (Primary) user. Understand their need for high-level data and complex projection tools',
  },
  {
    title: 'Define',
    description: 'Sales Directors need software to determine ideal pricing to maximize profitability. Task Flow Analysis for complex sales processes.',
  },
  {
    title: 'Ideate',
    description: 'Information Architecture (IA) Mapping. Initial concept generation leading to Low-Fidelity Wireframes (Low-Fi WFs).',
  },
  {
    title: 'Prototype',
    description: 'Mid-to-High-Fidelity Mockups for the Pipeline and Venue Map. Develop the High-Fidelity Interactive Prototype at desktop resolution. This includes complex yield projection chart mockups.',
  },
  {
    title: 'Test',
    description: 'Refinement and Validation (Implicit). Includes error handling design and visual design refinement. The goal is a final, polished prototype link.',
  },
];

export function ProjectDetail({ projectId, onNavigateHome, isEditMode }: ProjectDetailProps) {
  const [screens, setScreens] = useState<string[]>([]);
  const [editingScreenIndex, setEditingScreenIndex] = useState<number | null>(null);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  if (!projectId || !projectData[projectId as keyof typeof projectData]) {
    return null;
  }

  const project = projectData[projectId as keyof typeof projectData];

  // Initialize screens from project data
  if (screens.length === 0) {
    setScreens([...project.screens]);
  }

  const handleFileSelect = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        const updatedScreens = [...screens];
        updatedScreens[index] = imageUrl;
        setScreens(updatedScreens);
        setEditingScreenIndex(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = (index: number) => {
    fileInputRefs.current[index]?.click();
  };

  const displayScreens = screens.length > 0 ? screens : project.screens;

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={onNavigateHome}
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </button>
          
          <div className="flex items-center gap-4">
            <a 
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded-full hover:bg-white/5 transition-colors"
            >
              <Figma className="w-4 h-4" />
              <span>Figma</span>
            </a>
            <a 
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full hover:bg-white/90 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Site</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm opacity-60 mb-4">{project.category}</p>
          <h1 className="text-5xl md:text-7xl mb-8">{project.title}</h1>
        </div>
      </section>

      {/* Project Brief */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-8">Project Brief</h2>
          <p className="opacity-80 leading-relaxed">{project.brief}</p>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-8">Problem Statement</h2>
          <div className="p-8 border border-white/20 rounded-2xl bg-white/5">
            <p className="opacity-80 leading-relaxed">{project.problem}</p>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-8">Possible Solution</h2>
          <p className="opacity-80 leading-relaxed">{project.solution}</p>
        </div>
      </section>

      {/* Design Thinking Stages */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-12">Design Thinking Process</h2>
          
          <div className="space-y-8">
            {designThinkingStages.map((stage, index) => (
              <div 
                key={stage.title}
                className="p-8 border border-white/20 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <span>{index + 1}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl mb-4">{stage.title}</h3>
                    <p className="opacity-80 leading-relaxed">{stage.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Screens */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-12">Project Screens</h2>
          
          {isEditMode && (
            <div className="mb-8 p-4 bg-blue-500/20 border border-blue-500/50 rounded-lg">
              <p className="text-sm">
                📝 Edit Mode Active: Click on any project screen to upload from your computer. Supported formats: JPG, PNG, GIF, WebP
              </p>
            </div>
          )}
          
          <div className="grid md:grid-cols-2 gap-6">
            {displayScreens.map((screen, index) => (
              <div 
                key={index}
                className="relative aspect-video rounded-2xl overflow-hidden bg-white/10 group"
              >
                <ImageWithFallback 
                  src={screen} 
                  alt={`Screen ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Hidden file input */}
                <input 
                  type="file"
                  accept="image/*" 
                  ref={(el) => (fileInputRefs.current[index] = el)} 
                  className="hidden" 
                  onChange={(e) => handleFileSelect(index, e)}
                />
                
                {/* Edit Mode Overlay */}
                {isEditMode && (
                  <div 
                    className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    onClick={() => triggerFileInput(index)}
                  >
                    <Upload className="w-8 h-8 mb-2" />
                    <span className="text-sm">Click to upload</span>
                  </div>
                )}
                
                {editingScreenIndex === index && (
                  <div className="absolute bottom-4 left-4 right-4 bg-black/90 p-4 rounded-lg">
                    <p className="text-sm mb-2">Uploading...</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Links Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-8">View Project</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <a 
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 border border-white/20 rounded-2xl hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <Figma className="w-8 h-8" />
                <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl mb-2">Figma Design</h3>
              <p className="text-sm opacity-60">View the complete design file and prototypes</p>
            </a>
            
            <a 
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 border border-white/20 rounded-2xl hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <ExternalLink className="w-8 h-8" />
                <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl mb-2">Live Website</h3>
              <p className="text-sm opacity-60">Experience the working prototype</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-6 border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Interested in working together?</h2>
          <button 
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full hover:bg-white/90 transition-colors"
          >
            <span>View More Projects</span>
            <ArrowLeft className="w-5 h-5 rotate-180" />
          </button>
        </div>
      </section>
    </div>
  );
}