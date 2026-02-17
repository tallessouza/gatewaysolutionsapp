
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed w-full z-50 bg-[#0B1120]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center md:justify-start h-20 items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-cyan-400" />
            <span className="text-xl font-extrabold tracking-tight text-white">
              Gateway <span className="text-cyan-400">Solutions</span>
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
