import React from 'react';
import { Reveal } from './ui/Reveal';

export const Architecture: React.FC = () => {
  const cards = [
    {
      title: "Architecture",
      desc: "Precision, light, geometry. Our architectural approach shapes harmony between space and nature.",
      image: "https://picsum.photos/seed/architecture/600/900"
    },
    {
      title: "Interiors",
      desc: "Hand-crafted interiors with bespoke materials curated from around the world.",
      image: "https://picsum.photos/seed/interiors/600/900"
    },
    {
      title: "Materials",
      desc: "Only the finest sourced elements—marble, rare woods, brushed metals, artisanal finishes.",
      image: "https://picsum.photos/seed/materials/600/900"
    }
  ];

  return (
    <section id="architecture" className="bg-black py-0">
      <div className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-screen">
        {cards.map((card, idx) => (
          <div key={idx} className="group relative h-[60vh] md:h-full border-r border-white/10 overflow-hidden cursor-pointer">
            <img 
              src={card.image} 
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
            
            {/* Hover Border Effect */}
            <div className="absolute inset-4 border border-gold opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500" />

            <div className="absolute bottom-0 left-0 p-8 md:p-12 z-10 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="font-serif text-3xl md:text-4xl text-white mb-4">{card.title}</h3>
              <p className="text-gray-300 font-light text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 max-w-xs leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};