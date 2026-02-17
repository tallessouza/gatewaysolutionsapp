
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B1120] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-cyan-400" />
              <span className="text-xl font-extrabold tracking-tight text-white">
                Gateway <span className="text-cyan-400">Solutions</span>
              </span>
            </div>
            <p className="text-gray-500 max-w-sm">
              The premium payment processing layer for digital merchants. Focused on approval rates, stability, and fast liquidity.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Compliance</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li>PCI-DSS Level 1</li>
              <li>GDPR Ready</li>
              <li>256-bit Encryption</li>
              <li>Global Processing</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-sm">© 2026 Gateway Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-gray-600 font-bold uppercase tracking-widest">
            <span>Secure Infrastructure</span>
            <span>Stability First</span>
            <span>Enterprise Grade</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
