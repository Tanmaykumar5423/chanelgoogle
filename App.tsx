import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProject } from './components/FeaturedProject';
import { Portfolio } from './components/Portfolio';
import { Vision } from './components/Vision';
import { Architecture } from './components/Architecture';
import { Amenities } from './components/Amenities';
import { Investors } from './components/Investors';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-gold selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProject />
        <Portfolio />
        <Vision />
        <Architecture />
        <Amenities />
        <Investors />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;