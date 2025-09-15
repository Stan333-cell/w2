import React from 'react';
import { Sparkles, Home, Shield, Building } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Sparkles,
      title: 'Exterior Detailing',
      description: 'Restore your car\'s shine with deep cleaning and polish.',
      price: 'from $50',
      features: ['Paint correction', 'Wax application', 'Wheel cleaning', 'Tire shine'],
      image: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Home,
      title: 'Interior Detailing',
      description: 'Deep clean & sanitize your interior for comfort & health.',
      price: 'from $70',
      features: ['Vacuum & steam clean', 'Leather conditioning', 'Dashboard care', 'Odor elimination'],
      image: 'https://images.pexels.com/photos/6873894/pexels-photo-6873894.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Shield,
      title: 'Ceramic Coating',
      description: 'Long-lasting paint protection with glossy finish.',
      price: 'from $200',
      features: ['2-5 year protection', 'Hydrophobic coating', 'UV protection', 'Easy maintenance'],
      image: 'https://images.pexels.com/photos/3807386/pexels-photo-3807386.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      icon: Building,
      title: 'Fleet Services',
      description: 'Keep your business fleet spotless & protected.',
      price: 'Custom Quote',
      features: ['Volume discounts', 'Scheduled service', 'Fleet management', 'Branding options'],
      image: 'https://images.pexels.com/photos/1629212/pexels-photo-1629212.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Professional car detailing services designed to keep your vehicle looking its absolute best
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="group bg-dark-charcoal rounded-2xl shadow-2xl border border-brand-yellow/20 overflow-hidden hover:shadow-3xl hover:-translate-y-1 hover:border-brand-yellow/40 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className="p-3 bg-brand-yellow rounded-xl">
                      <Icon size={24} className="text-black" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="px-4 py-2 bg-black/90 backdrop-blur-sm rounded-full text-sm font-bold text-brand-yellow border border-brand-yellow/30">
                      {service.price}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 mb-4">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center space-x-2 text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-brand-yellow rounded-full"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className="w-full py-3 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg">
                    Learn More
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;