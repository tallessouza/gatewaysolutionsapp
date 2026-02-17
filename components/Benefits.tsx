
import React from 'react';
import { Target, Zap, TrendingUp } from 'lucide-react';

const benefits = [
  {
    icon: <Target className="w-10 h-10 text-cyan-400" />,
    title: 'High Approval Rates',
    description: 'Maximize your revenue with our industry-leading 98%+ approval rate. Never lose a sale to unnecessary bank declines or false fraud triggers.'
  },
  {
    icon: <Zap className="w-10 h-10 text-cyan-400" />,
    title: 'Fast Settlements',
    description: 'Get your funds quickly with D+2 settlement as standard. Scale your business operations with consistent, reliable, and predictable cash flow.'
  },
  {
    icon: <TrendingUp className="w-10 h-10 text-cyan-400" />,
    title: 'Boost Your Revenue',
    description: 'Increase your average ticket size with built-in tools like Smart Order Bumps, one-click upselling, and automated abandoned cart recovery.'
  }
];

const Benefits: React.FC = () => {
  return (
    <section className="py-24 bg-[#0B1120] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div 
              key={idx}
              className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="mb-6 p-3 rounded-2xl bg-cyan-500/10 inline-block group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{benefit.title}</h3>
              <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
