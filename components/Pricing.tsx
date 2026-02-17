
import React from 'react';
import { Check } from 'lucide-react';

const pricingFeatures = [
  'Unlimited Monthly Transactions',
  'Next-Day Payouts (D+2)',
  'Multi-Currency Support',
  '24/7 Priority Support',
  'Full API & SDK Access',
  'Smart Sales Recovery Suite',
  'Fraud Guard Protection',
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-[#0F172A] relative overflow-hidden scroll-mt-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">Simple, Transparent Pricing</h2>
          <p className="text-gray-400 text-lg">No hidden fees. No setup costs. Just one flat, competitive rate designed for modern merchants.</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="relative p-1 rounded-3xl bg-gradient-to-b from-cyan-500/50 to-blue-600/50 glow-accent transform hover:scale-[1.02] transition-transform duration-500">
            <div className="bg-[#0B1120] rounded-[22px] p-10 lg:p-12 text-center">
              <div className="mb-4 text-cyan-400 font-bold tracking-widest uppercase text-sm">Professional Plan</div>
              <div className="flex items-center justify-center gap-1 mb-8">
                <span className="text-7xl font-extrabold text-white">1.5%</span>
                <span className="text-gray-400 text-lg">/ transaction</span>
              </div>
              
              <div className="space-y-5 text-left max-w-xs mx-auto mb-4">
                {pricingFeatures.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
