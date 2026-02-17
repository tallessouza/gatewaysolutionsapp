
import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[40px] bg-gradient-to-br from-cyan-600 to-blue-700 p-12 lg:p-24 overflow-hidden text-center">
          {/* Decorative elements */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-black/20 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight">Ready to Accelerate Your Growth?</h2>
            <p className="text-xl text-white/80 font-medium">Reach out to our specialist team and discover how Gateway Solutions can transform your payment experience.</p>
            
            <div className="flex flex-col items-center gap-6 pt-4">
              <a
                href="mailto:contact@gatewaysolutions.com"
                className="flex items-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-all shadow-2xl"
              >
                <Mail className="w-6 h-6" /> contact@gatewaysolutions.com
              </a>
              <a 
                href="mailto:contact@gatewaysolutions.com"
                className="inline-flex items-center gap-1 text-white/70 hover:text-white font-bold transition-colors"
              >
                Send Us an Email <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
