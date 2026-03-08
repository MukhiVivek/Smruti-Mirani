import React from 'react';
import ServiceCard from './ServiceCard';
import { Droplets, Heart, Mic } from 'lucide-react';

const Experiences = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Wave decoration */}
      <div className="absolute top-0 left-0 w-full h-24 bg-brand-light/10" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 0)' }}></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-darker mb-6">How can I help you?</h2>
          <div className="h-1 w-20 bg-coral-500 mx-auto"></div>
        </div>

        <div className="grid gap-8">
          {/* First row - 2 cards */}
          <div className="grid md:grid-cols-2 gap-8 md:px-12 lg:px-24">
            <ServiceCard 
              icon={<Heart className="w-8 h-8 text-brand-light" />}
              title="Ocean Expeditions"
              description="Reconnect with your body, clear mental fog, and feel like yourself again."
              duration="5-day ocean reset"
              linkText="Learn More"
              isCompact={true}
              isFeatured={true}
              href="/expeditions"
            />
            
            <ServiceCard 
              icon={<Droplets className="w-8 h-8 text-brand-light" />}
              title="Be friends with water"
              description="Relax and feel safe in water — even if it's scared you before."
              duration="Weekend experience"
              linkText="Learn More"
              isCompact={true}
              isFeatured={true}
              href="/ocean-reset"
            />
          </div>

          {/* Second row - 1 card full width */}
          <div className="md:px-12 lg:px-24">
            <ServiceCard 
              icon={<Mic className="w-8 h-8 text-brand-medium" />}
              title="Want to start on land?"
              description="Invite me to guide your team or community into stillness, courage, and clarity—starting from the inside."
              duration=""
              buttonText="Invite Smruti to Speak"
              href="#contact"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experiences;