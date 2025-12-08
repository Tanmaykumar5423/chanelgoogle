import React from 'react';
import { Reveal } from './ui/Reveal';
import { TrendingUp, FileText, PieChart, Leaf } from 'lucide-react';

export const Investors: React.FC = () => {
  const cards = [
    { title: "Investment Portfolio", icon: PieChart },
    { title: "Quarterly Reports", icon: FileText },
    { title: "Growth Analytics", icon: TrendingUp },
    { title: "Sustainability", icon: Leaf },
  ];

  return (
    <section className="bg-gradient-to-b from-black to-softBlack py-32 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Investor Relations</h2>
            <p className="text-gray-400 max-w-xl font-light">
              Our developments deliver long-term appreciation, sustainable growth, and unmatched architectural distinction.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="group border border-white/10 p-8 hover:bg-white/5 transition-all duration-300 hover:border-gold/50 cursor-pointer h-full flex flex-col justify-between min-h-[240px]">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <card.icon className="text-gold w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2 group-hover:text-gold transition-colors">{card.title}</h3>
                  <div className="h-[1px] w-0 bg-gold group-hover:w-full transition-all duration-500 mt-4 opacity-50"></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};