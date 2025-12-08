import React, { useRef } from 'react';
import { Reveal } from './ui/Reveal';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const projects = [
  {
    title: "Le Palais Royal",
    location: "Paris, France",
    status: "Completed",
    image: "https://picsum.photos/seed/paris/600/800"
  },
  {
    title: "Azure Heights",
    location: "Dubai, UAE",
    status: "Under Construction",
    image: "https://picsum.photos/seed/dubai/600/800"
  },
  {
    title: "The Hamptons Estate",
    location: "New York, USA",
    status: "Planned",
    image: "https://picsum.photos/seed/ny/600/800"
  },
  {
    title: "Kyoto Gardens",
    location: "Kyoto, Japan",
    status: "Planned",
    image: "https://picsum.photos/seed/kyoto/600/800"
  }
];

export const Portfolio: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-black py-24 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 mb-16 flex justify-between items-end">
        <Reveal>
          <h2 className="text-gold text-xs uppercase tracking-[0.3em] mb-4">Portfolio</h2>
          <h3 className="font-serif text-4xl md:text-5xl">A Collection of <br/>Masterpieces</h3>
        </Reveal>
        
        <div className="hidden md:flex space-x-4">
          <button onClick={() => scroll('left')} className="p-4 border border-white/20 rounded-full hover:border-gold hover:text-gold transition-all">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button onClick={() => scroll('right')} className="p-4 border border-white/20 rounded-full hover:border-gold hover:text-gold transition-all">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto space-x-8 px-6 md:px-12 pb-12 hide-scrollbar snap-x snap-mandatory"
      >
        {projects.map((project, idx) => (
          <div 
            key={idx} 
            className="min-w-[85vw] md:min-w-[400px] group relative cursor-pointer snap-center"
          >
            <div className="h-[60vh] overflow-hidden relative mb-6">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 z-20">
                <span className={`px-3 py-1 text-[10px] uppercase tracking-widest border ${
                  project.status === 'Completed' ? 'bg-white text-black border-white' : 'bg-black/50 text-white backdrop-blur border-white/20'
                }`}>
                  {project.status}
                </span>
              </div>
            </div>
            
            <h4 className="font-serif text-2xl group-hover:text-gold transition-colors">{project.title}</h4>
            <p className="text-gray-500 uppercase text-xs tracking-widest mt-2">{project.location}</p>
          </div>
        ))}
        {/* Spacer for right padding */}
        <div className="min-w-[20px]"></div>
      </div>
    </section>
  );
};