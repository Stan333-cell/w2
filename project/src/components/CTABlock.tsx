import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CTABlockProps {
  id: string;
  headline: string;
  subheadline?: string;
  buttonText: string;
}

const CTABlock: React.FC<CTABlockProps> = ({ 
  id, 
  headline, 
  subheadline, 
  buttonText
}) => {
  return (
    <section 
      id={id}
      className="py-20 bg-brand-yellow text-black"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          {headline}
        </h2>
        
        {subheadline && (
          <p className="text-xl mb-8 text-black/80">
            {subheadline}
          </p>
        )}
        
        <a
          href="#booking"
          className="inline-flex items-center space-x-3 px-8 py-4 text-lg font-bold rounded-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 bg-black text-brand-yellow hover:bg-dark-charcoal border-2 border-black hover:border-dark-charcoal"
        >
          <span>{buttonText}</span>
          <ArrowRight size={20} />
        </a>
      </div>
    </section>
  );
};

export default CTABlock;