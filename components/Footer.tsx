import React from 'react';
import { Instagram, Linkedin, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-8 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12 text-center">
        
        <h2 className="font-serif text-3xl md:text-5xl tracking-wider mb-12 text-white hover:text-gold transition-colors duration-500 cursor-pointer">
          CHANEL DEVELOPMENTS
        </h2>

        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12 font-sans text-xs uppercase tracking-[0.2em] text-gray-400">
          <a href="#" className="hover:text-gold transition-colors">Developments</a>
          <a href="#" className="hover:text-gold transition-colors">About</a>
          <a href="#" className="hover:text-gold transition-colors">Architecture</a>
          <a href="#" className="hover:text-gold transition-colors">News</a>
          <a href="#" className="hover:text-gold transition-colors">Contact</a>
        </div>

        <div className="flex justify-center space-x-8 mb-16">
          <a href="#" className="text-white hover:text-gold transition-transform hover:-translate-y-1"><Instagram size={20} /></a>
          <a href="#" className="text-white hover:text-gold transition-transform hover:-translate-y-1"><Linkedin size={20} /></a>
          <a href="#" className="text-white hover:text-gold transition-transform hover:-translate-y-1"><Facebook size={20} /></a>
          <a href="#" className="text-white hover:text-gold transition-transform hover:-translate-y-1"><Twitter size={20} /></a>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 uppercase tracking-widest">
          <p>&copy; 2024 Chanel Real Estate Developments. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};