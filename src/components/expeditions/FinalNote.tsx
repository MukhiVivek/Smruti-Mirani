import React from 'react';

const FinalNote = () => {
  return (
    <section className="py-20 px-4 bg-brand-darker">
      <div className="max-w-2xl mx-auto text-center">
        <div className="space-y-8">
          <p className="text-2xl text-white">
            You’ve come this far. That means something in you already knows.<br />
            PS: This isn’t for the faint-hearted. This is for the ones who are brave enough to feel deeply, and be open to be vulnerable.<br />
            PPS: But if something in you whispered “yes”… “I Sea You.”"
          </p>
          <div>
            <a
              href="https://calendly.com/smrutimirani/deep-reset"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-5 bg-coral-500 text-white rounded-lg text-2xl font-medium hover:bg-coral-600 transition-all duration-300 hover:scale-105 shadow-glow-coral"
            >
              I'm in. Let's begin. Chalo. →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalNote;