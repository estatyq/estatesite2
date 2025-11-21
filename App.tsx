
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ListingSection from './components/ListingSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#030303] text-white overflow-x-hidden relative selection:bg-white/20 font-sans">
      
      {/* Background Noise Texture */}
      <div className="noise-bg opacity-[0.03] fixed inset-0 pointer-events-none z-0"></div>

      {/* Main Canvas Wrapper */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 md:px-6 flex flex-col gap-6 pt-6 pb-6">
        
        {/* Sticky Navbar Block */}
        <Navbar />
        
        <main className="flex flex-col gap-6">
          {/* Hero Grid Blocks */}
          <Hero />
          
          {/* Listings Grid */}
          <ListingSection />
        </main>

        {/* Footer Block */}
        <Footer />
        
      </div>
    </div>
  );
};

export default App;
