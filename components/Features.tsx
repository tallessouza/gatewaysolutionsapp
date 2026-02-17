
import React from 'react';
import { Shield, Globe, ShoppingCart, RefreshCcw } from 'lucide-react';

const features = [
  {
    title: 'High Conversion Checkout',
    description: 'Our optimized checkout flow is designed to minimize friction and maximize conversions. Mobile-ready and lightning-fast, ensuring your customers never abandon their carts.',
    icon: <ShoppingCart className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    title: 'Smart Sales Recovery',
    description: 'Intelligent automation that recovers abandoned carts and retries declined payments automatically using machine learning to find the best processing route.',
    icon: <RefreshCcw className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?auto=format&fit=crop&q=80&w=800&h=600',
    reverse: true
  },
  {
    title: 'Advanced Fraud Protection',
    description: 'Enterprise-grade fraud detection powered by sophisticated algorithms to keep your business safe while maintaining seamless experiences for legitimate customers.',
    icon: <Shield className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    title: 'Global Multi-Currency Support',
    description: 'Accept payments from customers worldwide with seamless currency handling and local payment method routing to increase your global footprint.',
    icon: <Globe className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800&h=600',
    reverse: true
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 space-y-32 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-white mb-6">Engineered for Massive Scale</h2>
          <p className="text-gray-400 text-lg">We provide the technical foundation your business needs to grow from first sale to global domination.</p>
        </div>

        {features.map((feature, idx) => (
          <div key={idx} className={`flex flex-col lg:items-center gap-12 ${feature.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
            <div className="flex-1 space-y-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                {feature.icon}
              </div>
              <h3 className="text-3xl font-bold text-white">{feature.title}</h3>
              <p className="text-gray-400 text-lg leading-relaxed">{feature.description}</p>
              <ul className="space-y-3">
                {['Real-time analytics', 'Full API access', 'PCI-DSS Level 1 compliant'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-800/50 aspect-video lg:aspect-square max-h-[500px]">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover opacity-60 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1120]/80 to-transparent" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
