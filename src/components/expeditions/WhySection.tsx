import React from 'react';

const WhySection = () => {
  return (
    <section className="py-20 px-4 bg-brand-darker">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Why This Exists</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://i.imgur.com/ERDBoXv.jpeg"
                alt="Ocean meditation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 text-xl text-white">
            <p>Let's be real: life gets heavy. The pressure to perform. The constant noise. The feeling that you've lost your spark.</p>
            <p>Nature has a way of softening that noise. Especially the ocean. Its vastness humbles you. Its silence holds you. It's where many of us finally let go.</p>
            <p>This expedition isn't about escaping life. It's about returning to it — lighter, clearer, braver.</p>
            <p>Most people wait until burnout to allow a reset. You can choose it before the crash.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;