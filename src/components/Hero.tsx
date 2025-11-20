import image_34f71a794522901be4c52b8baa08aadcaa263751 from 'figma:asset/34f71a794522901be4c52b8baa08aadcaa263751.png';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl">
                Welcome to
                <br />
                My Design
                <br />
                Portfolio
              </h1>
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 rounded-full">
                <span className="text-sm opacity-80">Vuyolwentsha Mtshakazi / UX and UI Designer</span>
              </div>
            </div>
          </div>
          
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-[400px] h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-full" />
              <ImageWithFallback 
                src={image_34f71a794522901be4c52b8baa08aadcaa263751} 
                alt="Profile" 
                className="relative w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </div>
        
        <div className="mt-20 flex justify-end">
          <button className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
            <ArrowRight className="w-4 h-4" />
            <span>Work with me today</span>
          </button>
        </div>
      </div>
    </section>
  );
}