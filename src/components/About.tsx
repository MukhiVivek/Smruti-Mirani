import React from 'react';

const About = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50 relative">
      {/* Wave decoration */}
      <div className="absolute top-0 left-0 w-full overflow-hidden h-20">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="absolute bottom-0 w-full h-20 text-white fill-current"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-brand-darker mb-4">About Smruti</h2>
          <div className="h-1 w-20 bg-coral-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Main image */}
          <div className="flex justify-center">
            <div className="w-[300px] h-[300px] rounded-full overflow-hidden">
              <img
                src="https://i.imgur.com/nCnJdQS.jpeg"
                alt="Smruti Mirani"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text content */}
          <div className="space-y-6 text-lg text-brand-darker">
            <p>
              In college, a friend asked Smruti, 'What would you do with a whole year off?' to which Smruti said, 'Live on a remote island—like James Bond after the climax.' Little did she know that dream would become her reality, not as an escape, but as a way of life. 
            </p>

            <p>
              After graduating from IIT Bombay, Smruti contributed to the Education industry in multiple roles, including leadership roles - managing company clients, stakeholders and delivering workshops. In 2022, facing burnout, she boarded a one-way flight to the Andamans, seeking peace. That’s when freediving found her, and it cracked her wide open. She has been slow travelling and freediving since.
            </p>

            <p>
              Smruti became the first Indian woman to dive deeper than 40m on a single breath in May 2024 in Koh Phangan, Thailand. She believes that when you befriend your fear, anything is possible. Since then, Smruti has guided 35+ people on how to feel safe, calm, and truly alive underwater.
            </p>            
            
            <p>
              She lives by the values that saved her: freedom, bravery, and adventure.
              Smruti is on a mission to empower other women (and men) to lead brave lives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;