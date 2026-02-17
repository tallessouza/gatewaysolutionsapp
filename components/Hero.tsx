
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden scroll-mt-28">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-sm font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Now Processing Globally
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-white tracking-tight">
              The Modern Payment <span className="gradient-text">Gateway</span> for Digital Business
            </h1>
            
            <p className="text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Fast settlements, industry-leading approval rates, and a secure gateway architecture — all in one streamlined platform designed to scale with your ambition.
            </p>
          </div>

          <div className="relative group">
            {/* Mockup Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/50 backdrop-blur shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200&h=900" 
                alt="Business Dashboard and Analytics" 
                className="w-full h-auto opacity-70 group-hover:opacity-90 transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent" />
              
              {/* Floating Element 1 */}
              <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl shadow-2xl animate-bounce duration-[3000ms]">
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-1 font-bold">Transaction Success</div>
                <div className="text-2xl font-bold text-cyan-400">98.4%</div>
              </div>

              {/* Floating Element 2 */}
              <div className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-cyan-500" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Payout Released</div>
                    <div className="text-xs text-gray-400">Settled D+2</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
