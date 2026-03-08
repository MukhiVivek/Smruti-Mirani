import React from 'react';
import { Waves as Wave } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-darker via-brand-dark to-brand-medium">
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-darker/95 via-brand-darker/90 to-brand-darker/80"></div>

      {/* Background image with parallax effect */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.imgur.com/IZiGyvn.png"
          alt="Calm ocean waters"
          className="w-full h-full object-cover opacity-20 scale-110 transform motion-safe:animate-subtle-drift"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          {/* Decorative wave icon */}
          <div className="flex justify-center">
            <Wave className="w-16 h-16 text-brand-light opacity-80 animate-gentle-wave" />
          </div>

          {/* Main heading with gradient text */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Deep Reset: Let the Ocean Hold You Again
          </h1>

          <p className="text-xl md:text-2xl text-white leading-relaxed max-w-2xl mx-auto">
            This isn't another retreat. It's a gentle return to yourself — 
            guided by the rhythm of waves, the depth of breath, and the wisdom of water.
          </p>

          {/* Feature points with soft glow */}
          <div className="grid md:grid-cols-3 gap-6 text-white/90 text-lg mt-12">
            {[
              'Feel calm in your body again',
              'Learn to regulate your nervous system',
              'Leave with tools for daily resilience'
            ].map((text, index) => (
              <div 
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-lg px-6 py-4 shadow-glow"
              >
                {text}
              </div>
            ))}
          </div>

          {/* CTA section */}
          <div className="mt-12 space-y-6">
            <a
              href="https://calendly.com/smrutimirani/deep-reset"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-coral-500 text-white rounded-lg text-xl font-medium hover:bg-coral-600 transition-all duration-300 hover:scale-105 shadow-glow-coral"
            >
              Yes, I'm Ready for a Deep Reset →
            </a>
            <p className="text-white text-2xl font-medium">
              7-Day Diving Expedition | Maldives & Lakshadweep
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;