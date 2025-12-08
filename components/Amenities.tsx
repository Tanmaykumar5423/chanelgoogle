import React from 'react';
import { Reveal } from './ui/Reveal';

export const Amenities: React.FC = () => {
  const amenities = [
    {
      title: "Private Beach Club",
      subtitle: "Exclusive Access",
      image: "https://picsum.photos/seed/beach/1920/1080",
      align: 'left'
    },
    {
      title: "Wellness Sanctuary",
      subtitle: "Spa & Rejuvenation",
      image: "https://picsum.photos/seed/spa/1920/1080",
      align: 'right'
    },
    {
      title: "Infinity Rooftop",
      subtitle: "Skyline Views",
      image: "https://picsum.photos/seed/roof/1920/1080",
      align: 'left'
    }
  ];

  return (
    <section id="amenities" className="bg-softBlack text-white">
      <div className="py-24 px-6 text-center">
         <Reveal>
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">The Experience</p>
          <h2 className="font-serif text-4xl md:text-6xl">The Art of Living, Elevated</h2>
         </Reveal>
      </div>

      <div className="space-y-0">
        {amenities.map((item, idx) => (
          <div key={idx} className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden group">
            <img 
              src={item.image} 
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-[20s] ease-linear transform scale-100 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-700" />
            
            <div className={`absolute top-1/2 -translate-y-1/2 ${item.align === 'left' ? 'left-12 md:left-24' : 'right-12 md:right-24 text-right'} z-10 max-w-xl`}>
              <Reveal>
                <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4 bg-black/50 backdrop-blur-sm inline-block px-4 py-2">{item.subtitle}</p>
                <h3 className="font-serif text-5xl md:text-7xl text-white mb-6 drop-shadow-2xl">{item.title}</h3>
                <p className="text-lg text-white/90 font-light max-w-md drop-shadow-md">
                  A curated collection of experiences designed for ultimate comfort, privacy, and serenity.
                </p>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};