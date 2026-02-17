
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Integrations from './components/Integrations';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-cyan-500/30">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Features />
        <Pricing />
        <Integrations />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;
