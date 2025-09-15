import React from 'react';
import { Truck, Leaf, Shield, Users } from 'lucide-react';

const TrustStrip = () => {
  const features = [
    {
      icon: Truck,
      text: 'Fully Mobile & Shop Options'
    },
    {
      icon: Leaf,
      text: 'Eco-Friendly, Premium Products'
    },
    {
      icon: Shield,
      text: 'Insured & Satisfaction Guaranteed'
    },
    {
      icon: Users,
      text: 'Over 500 Happy Clients'
    }
  ];

  return (
    <section className="py-16 bg-dark-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-xl bg-medium-charcoal border border-brand-yellow/20 hover:border-brand-yellow/40 hover:bg-light-charcoal transition-all duration-300 shadow-lg"
              >
                <div className="p-4 bg-brand-yellow/10 rounded-xl border border-brand-yellow/30">
                  <Icon size={32} className="text-brand-yellow" />
                </div>
                <p className="text-lg font-semibold">{feature.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;