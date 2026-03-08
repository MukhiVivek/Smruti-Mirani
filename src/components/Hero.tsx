import React from 'react';
import { ArrowRight } from 'lucide-react';
import MediaFeature from './MediaFeature';

const Hero = () => {
  return (
    <section className="bg-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {/* Content */}
          <div className="lg:w-1/2 space-y-5 lg:space-y-9 text-center">
            <div className="space-y-2 lg:space-y-3">
              <h1 className="font-bold text-brand-darker font-title">
                <span className="block text-3xl sm:text-4xl lg:text-5xl">Hello</span>
                <span className="block text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">I'm Smruti Mirani,</span>
              </h1>
              <p className="text-xl lg:text-2xl text-brand-dark leading-tight">
                An IIT Bombay engineer turned freediving instructor and athlete on a mission to help people feel bold, alive, and safe—sometimes underwater.
              </p>
            </div>

            {/* Media Features */}
            <div className="space-y-5">
              <p className="text-lg text-brand-darker uppercase tracking-wider">As featured in:</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 items-center gap-8 lg:gap-12 max-w-4xl mx-auto px-4">
                <MediaFeature 
                  name="The Better India" 
                  logo="https://i.imgur.com/lTgfEbw.png"
                  link="https://www.instagram.com/p/DFXEq1oojPs/?utm_source=ig_web_copy_link"
                  size="normal"
                />
                <MediaFeature 
                  name="The Times of India" 
                  logo="https://i.imgur.com/O7OExVW.png" 
                  link="https://www.ahmedabadmirror.com/going-with-the-flow/81871548.html"
                  size="large"
                />
                <MediaFeature 
                  name="The Millennial Comrade" 
                  logo="https://i.imgur.com/ik6MPOz.png"
                  link="https://open.spotify.com/episode/2tnwtn19idwqOtRzumluxo?si=w7WnzD_QSIOX9aZG2aosYA"
                  size="large"
                />
                <MediaFeature 
                  name="Outlook Traveller" 
                  logo="https://i.imgur.com/IqMYTJY.png"
                  link="https://www.outlooktraveller.com/celebrating-people/meet-smruti-mirani-indias-first-woman-to-freedive-40m"
                  size="larger"
                />
              </div>
            </div>
          </div>

          {/* Main Image */}
          <div className="lg:w-1/2 relative w-[240px] sm:w-[280px] lg:w-full max-w-[400px]">
            <div className="relative rounded-full overflow-hidden shadow-xl aspect-square">
              <img
                src="https://i.imgur.com/Js32K0N.jpeg"
                alt="Smruti Mirani Freediving"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-darker/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;