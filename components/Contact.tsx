import React from 'react';
import { Button } from './ui/Button';
import { Phone, MapPin, Mail } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-black text-white pt-32 pb-16 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Form */}
          <div>
            <Reveal>
              <h2 className="font-serif text-4xl md:text-5xl mb-2">Begin Your Private Consultation</h2>
              <p className="text-gray-400 font-light mb-12">Your next residence begins with a conversation.</p>
            </Reveal>
            
            <form className="space-y-8">
              <Reveal delay={100}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold">Name</label>
                    <input type="text" className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold focus:outline-none transition-colors placeholder-white/20" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold">Email</label>
                    <input type="email" className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold focus:outline-none transition-colors placeholder-white/20" placeholder="john@example.com" />
                  </div>
                </div>
              </Reveal>
              
              <Reveal delay={200}>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold">Message</label>
                  <textarea rows={4} className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold focus:outline-none transition-colors placeholder-white/20 resize-none" placeholder="I am interested in..."></textarea>
                </div>
              </Reveal>

              <Reveal delay={300}>
                <div className="flex items-center space-x-3 mb-8">
                  <input type="checkbox" id="tour" className="accent-gold w-4 h-4" />
                  <label htmlFor="tour" className="text-sm text-gray-400">Schedule a Virtual Tour</label>
                </div>
                
                <Button className="w-full md:w-auto">Request Consultation</Button>
              </Reveal>
            </form>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col justify-between">
            <Reveal delay={200}>
              <div className="bg-softBlack p-12 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <MapPin size={120} />
                </div>
                <h3 className="font-serif text-2xl mb-8 text-gold">Global Headquarters</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="text-gold w-5 h-5 mt-1" />
                    <div>
                      <p className="font-medium">Monaco</p>
                      <p className="text-gray-400 text-sm">12 Avenue des Spélugues, 98000 Monaco</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Phone className="text-gold w-5 h-5 mt-1" />
                    <div>
                      <p className="font-medium">Direct Line</p>
                      <p className="text-gray-400 text-sm">+377 98 98 00 00</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail className="text-gold w-5 h-5 mt-1" />
                    <div>
                      <p className="font-medium">Private Concierge</p>
                      <p className="text-gray-400 text-sm">concierge@chaneldevelopments.com</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                   <img src="https://picsum.photos/seed/map/600/300" alt="Map Location" className="w-full h-32 object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};