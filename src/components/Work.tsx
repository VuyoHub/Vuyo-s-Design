import { ExternalLink, Upload } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useRef } from 'react';

interface WorkProps {
  onNavigateToProject: (projectId: string) => void;
  isEditMode: boolean;
}

const initialProjects = [
  {
    id: 'Event-Space-Yield-Optimizer',
    title: 'Event Space Yield Optimizer',
    category: 'Mobile App',
    image: 'https://ik.imagekit.io/atldqlsre/Venue%20Map%20(1).png', // Replace with your image path
  },
  {
    id: 'breva-luggage-website',
    title: 'The Breva Luggage Website',
    category: 'Website & Mobile',
    image: 'https://ik.imagekit.io/atldqlsre/Home%20(5).png', // Replace with your image path
  },
  {
    id: 'local-ui-profile',
    title: 'Local lit Finder by Indie Book Guild',
    category: 'Mobile App',
    image: 'https://ik.imagekit.io/atldqlsre/Book%20inventory.png', // Replace with your image path
  },
  {
    id: 'bartender-ltd-team',
    title: 'Bartender LTD',
    category: 'Website',
    image: 'https://ik.imagekit.io/atldqlsre/View%20shop%20the%20cocktail%20Negroni.png', // Replace with your image path
  },
];

export function Work({ onNavigateToProject, isEditMode }: WorkProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleFileSelect = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        const updatedProjects = [...projects];
        updatedProjects[index].image = imageUrl;
        setProjects(updatedProjects);
        setEditingIndex(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
  };

  const triggerFileInput = (index: number) => {
    fileInputRefs.current[index]?.click();
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-12">My Work</h2>
        
        {isEditMode && (
          <div className="mb-8 p-4 bg-blue-500/20 border border-blue-500/50 rounded-lg">
            <p className="text-sm">
              📝 Edit Mode Active: Click on any project image to upload from your computer. Supported formats: JPG, PNG, GIF, WebP
            </p>
          </div>
        )}
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className="group"
            >
              <div 
                className={`relative aspect-square rounded-3xl overflow-hidden mb-4 bg-white/5 ${
                  isEditMode ? 'cursor-pointer ring-2 ring-blue-500/50' : 'cursor-pointer'
                }`}
                onClick={() => {
                  if (isEditMode) {
                    startEditing(index);
                  } else {
                    onNavigateToProject(project.id);
                  }
                }}
              >
                <ImageWithFallback 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {!isEditMode && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <ExternalLink className="w-5 h-5" />
                      </div>
                    </div>
                  </>
                )}
                {isEditMode && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="w-6 h-6" />
                      <span className="text-sm">Click to upload</span>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Hidden file input */}
              <input
                ref={(el) => (fileInputRefs.current[index] = el)}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileSelect(index, e)}
                className="hidden"
              />
              
              {editingIndex === index && (
                <div className="mb-4 space-y-2">
                  <button
                    onClick={() => triggerFileInput(index)}
                    className="w-full px-4 py-3 bg-blue-500 rounded-lg text-sm hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Choose Image from Computer
                  </button>
                  <button
                    onClick={() => {
                      setEditingIndex(null);
                    }}
                    className="w-full px-4 py-2 bg-white/10 rounded-lg text-sm hover:bg-white/20 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
              
              <h3 className="mb-1">{project.title}</h3>
              <p className="text-sm opacity-60">{project.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}