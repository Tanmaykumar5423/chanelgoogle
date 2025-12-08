import React, { useState } from 'react';
import { Reveal } from './ui/Reveal';
import { Button } from './ui/Button';
import { ArrowRight, Waves, Sun, Smartphone } from 'lucide-react';

export const FeaturedProject: React.FC = () => {
  const [activeImage, setActiveImage] = useState(0);
  const images = [
    "https://picsum.photos/seed/monaco1/800/1000",
    "https://picsum.photos/seed/monaco2/800/1000",
    "https://picsum.photos/seed/monaco3/800/1000"
  ];

  return (
    <section id="featured" className="bg-softBlack py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Interactive Gallery */}
          <Reveal className="relative h-[600px] w-full group overflow-hidden">
            {images.map((img, idx) => (
              <div 
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  idx === activeImage ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img 
                  src={img} 
                  alt={`Chanel Residence View ${idx + 1}`} 
                  className="w-full h-full object-cover transform transition-transform duration-[10s] group-hover:scale-110"
                />
              </div>
            ))}
            
            <div className="absolute bottom-8 left-8 flex space-x-4">
              {images.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`h-1 transition-all duration-300 ${
                    activeImage === idx ? 'w-12 bg-gold' : 'w-6 bg-white/50 hover:bg-white'
                  }`}
                />
              ))}
            </div>
            
            <div className="absolute top-8 right-8 bg-black/80 backdrop-blur text-gold px-4 py-2 uppercase tracking-widest text-xs border border-white/10">
              Signature Series
            </div>
          </Reveal>

          {/* Right: Content */}
          <div className="space-y-12">
            <Reveal delay={200}>
              <div className="flex items-center space-x-4 mb-6">
                <span className="h-[1px] w-12 bg-gold"></span>
                <span className="text-gold uppercase tracking-[0.2em] text-xs">Monaco / French Riviera</span>
              </div>
              <h2 className="font-serif text-4xl md:text-6xl mb-6">The Chanel Residence</h2>
              <p className="text-gray-400 font-light leading-relaxed text-lg mb-8 border-l border-gold/30 pl-6">
                A masterpiece overlooking the Riviera, blending architectural precision with refined luxury. Designed for those who expect nothing but the extraordinary.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12 border-t border-white/10 pt-8">
                <div className="space-y-3">
                  <Waves className="text-gold w-6 h-6 mb-2" />
                  <h4 className="font-serif text-lg">Marina Access</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Direct & Private</p>
                </div>
                <div className="space-y-3">
                  <Sun className="text-gold w-6 h-6 mb-2" />
                  <h4 className="font-serif text-lg">Sky Lounge</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Panoramic Views</p>
                </div>
                <div className="space-y-3">
                  <Smartphone className="text-gold w-6 h-6 mb-2" />
                  <h4 className="font-serif text-lg">Smart Living</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Integrated AI</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={600}>
              <Button className="group flex items-center gap-4">
                View Project 
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};