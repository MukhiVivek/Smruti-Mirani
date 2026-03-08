import React from 'react';
import ServiceCard from './ServiceCard';
import { Waves as Wave, Mic, Heart, User } from 'lucide-react';

const Experiences = () => {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Wave decoration */}
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-darker mb-6">How I Can Help You Transform?</h2>
          <div className="h-1 w-20 bg-coral-500 mx-auto"></div>
        </div>

        <div className="space-y-8 md:px-12 lg:px-24">
          <ServiceCard 
            icon={<Wave className="w-8 h-8 text-brand-medium" />}
            title="Soulful Ocean Expeditions"
            description="A gentle return to yourself — guided by the rhythm of the waves, the depth of your breath, and the silence of salty water."
            duration="7-day ocean reset"
            buttonText="Ocean Calling"
            href="/expeditions"
            image="https://i.imgur.com/gC2rEWP.jpeg"
          />
          
          <ServiceCard 
            icon={<Mic className="w-8 h-8 text-brand-medium" />}
            title="Courageous Conversations on Land"
            description="Smruti says what others are afraid to say – with compassion, clarity, and from experience."
            duration="Email the Team on hello@deepdivewithsmruti.com"
            buttonText="Invite Smruti as Keynote Speaker"
            href="https://calendly.com/smrutimirani/exclusive"
            image="https://i.imgur.com/qZVrGia.jpeg"
          />
          
          <ServiceCard 
            icon={<Heart className="w-8 h-8 text-brand-medium" />}
            title="Sponsor Smruti’s Journey"
            description="“Amdavadi girl Smruti Mirani is the first Indian woman to have dived deeper than 40m underwater on a single breath.” - Times of India. 
            You can support her, and be with her in spirit as she writes her story to inspire & liberate others."
            duration=""
            buttonText="Be a Sponsor"
            href="https://rzp.io/rzp/lKV0W261"
            image="https://i.imgur.com/lh7NUTY.jpeg"
          />
          
          <ServiceCard 
            icon={<User className="w-8 h-8 text-brand-medium" />}
            title="1-1 Mentorship for Women"
            description="For the woman who knows she’s meant for more — and is ready to act on it."
            duration=""
            buttonText="Apply to Work with Smruti"
            href="https://calendly.com/smrutimirani/mentor"
            image="https://i.imgur.com/OAoIkXi.jpeg"
          />
        </div>
      </div>
    </section>
  );
};

export default Experiences;