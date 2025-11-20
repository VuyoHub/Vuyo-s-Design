import image_eddeef34a36f6beaca43ff786c2e405580170cb0 from 'figma:asset/eddeef34a36f6beaca43ff786c2e405580170cb0.png';
import image_6b61dc50a61daf6152a51bf1b3506b8b4c08728b from 'figma:asset/6b61dc50a61daf6152a51bf1b3506b8b4c08728b.png';
import image_c9990ae9ceccc1171a9d1d573d5fe9973a2cb6cc from 'figma:asset/c9990ae9ceccc1171a9d1d573d5fe9973a2cb6cc.png';
import { GraduationCap, Briefcase, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl mb-6">Who is Vuyo?</h2>
            <p className="opacity-80 leading-relaxed">
              I'm fundamentally about creating technology that works for people in one way or another. I've been diving deep into understanding human behavior. I can easily use that knowledge as a tool to guide my approach to think, perceive, and interact with the world around me through the lens of designing digital tools.
            </p>
          </div>
          
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-[300px] h-[400px]">
              <ImageWithFallback 
                src={image_eddeef34a36f6beaca43ff786c2e405580170cb0} 
                alt="About" 
                className="w-full h-full object-cover rounded-[40px]"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-4xl md:text-5xl mb-12">My Background</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5" />
                <h3 className="text-xl">Certifications</h3>
              </div>
              <ul className="space-y-2 opacity-80">
                <li>• ADOBE Photoshop</li>
                <li>• ADOBE Illustrator</li>
                <li>• CPUX-F</li>
                <li>•CPUX-M</li>
                <li>• HTML/CSS</li>
                <li>• Microsoft Powerpoint</li>
                <li>• System development Certificate level II</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5" />
                <h3 className="text-xl">Education</h3>
              </div>
              <ul className="space-y-2 opacity-80">
                <li>• The Hill High School, 2015</li>

                <li>• Maharishi Invincibility Institution, 2021-Current</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5" />
                <h3 className="text-xl">Work Experience</h3>
              </div>
              <ul className="space-y-2 opacity-80">
                <li>• Receptionist at Salvino Del Bene,2018-2019</li>
                <li>• Aviwe Business Development,2019-2020</li>
                <li>• Hostess at Marabi Jazz Club 2024-2025 (Part time)
</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}