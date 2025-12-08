import React from 'react';
import { Reveal } from './ui/Reveal';
import { Button } from './ui/Button';

export const Vision: React.FC = () => {
  return (
    <section id="vision" className="bg-white text-black py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          <div className="lg:col-span-4">
             <Reveal>
              <h2 className="font-serif text-5xl md:text-6xl leading-none">
                The <br/> Chanel <br/> Vision
              </h2>
              <div className="w-24 h-1 bg-black mt-8 mb-8"></div>
              <p className="text-xs uppercase tracking-[0.3em] font-semibold">Our Philosophy of Living</p>
             </Reveal>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between">
            <Reveal delay={200}>
              <p className="font-serif text-2xl md:text-3xl leading-relaxed text-softBlack/90 mb-12">
                "At Chanel Developments, we believe that a home is more than a place—it is a sanctuary, an expression of identity, and a legacy for generations. We design with intention, detail, and artistry to create residences that stand timelessly in the world’s most iconic destinations."
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div className="flex flex-col md:flex-row justify-between items-end border-t border-black/10 pt-12">
                <div className="mb-8 md:mb-0">
                  <p className="font-handwriting text-4xl mb-2 italic font-serif">Alexandre Chanel</p>
                  <p className="text-xs uppercase tracking-wider text-gray-500">Founder & CEO</p>
                </div>
                <Button variant="text" className="text-black hover:text-gold border-black hover:border-gold">
                  Discover Our Heritage
                </Button>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};