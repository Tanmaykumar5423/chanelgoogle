import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image simulating video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10" />
        <img 
          src="https://picsum.photos/seed/archhero2/1920/1080" 
          alt="Luxury Skyline" 
          className="w-full h-full object-cover animate-slow-zoom opacity-80"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <h2 className="text-gold text-xs md:text-sm uppercase tracking-[0.4em] mb-6 animate-fade-in-up">
          Est. 2024
        </h2>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          Crafting Landmark Residences <br className="hidden md:block" /> of Timeless Elegance
        </h1>
        <p className="font-sans text-white/80 text-sm md:text-lg tracking-wide mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          Where architecture becomes art, and living becomes an experience.
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center animate-fade-in-up" style={{ animationDelay: '600ms' }}>
          <Button variant="primary">Explore Developments</Button>
          <Button variant="outline">Book a Private Viewing</Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce duration-[2000ms]">
        <ChevronDown className="text-white/50 w-6 h-6" />
      </div>
    </section>
  );
};