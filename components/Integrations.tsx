
import React from 'react';

const platforms = [
  'Shopify', 'WooCommerce', 'Magento', 'Salesforce', 'BigCommerce', 'Wix'
];

const Integrations: React.FC = () => {
  return (
    <section className="py-20 bg-[#0B1120] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-gray-500 font-bold tracking-widest uppercase text-sm mb-12">Seamless Integration with Your Ecosystem</h2>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {platforms.map((name) => (
            <div key={name} className="flex flex-col items-center gap-2">
               <div className="text-2xl font-black text-white">{name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;
