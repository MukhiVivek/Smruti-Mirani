import React from 'react';

const ExperienceSection = () => {
  return (
    <section className="py-20 px-4 bg-brand-darker">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">What You'll Experience</h2>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="space-y-6 text-xl text-white">
              <p>Imagine waking up to the sound of waves. You stretch, breathe, and prepare to meet the ocean. Each morning, you explore the open ocean - swimming, snorkelling, scuba diving or freediving. With every dive, something softens inside you.</p>
              <p>Afternoons are slow: fresh food, hammocks, honest laughter. Evenings bring movement, games, stories, and the kind of journaling that reveals your next step.</p>
              <p>You'll laugh. You'll cry. You'll surrender. And by Day 7, you would have done something you once feared: dived 5-15m deep into the ocean - into silence, calm and courage.</p>
            </div>
            <div className="mt-8">
              <a
                href="https://calendly.com/smrutimirani/deep-reset"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-coral-500 text-white rounded-lg text-xl font-medium hover:bg-coral-600 transition-colors"
              >
                I'm Ready to Feel Alive Again →
              </a>
            </div>
          </div>
          <div className="relative h-[400px]">
            <img
              src="https://i.imgur.com/AxkDVUx.jpeg"
              alt="Ocean experience"
              className="rounded-2xl shadow-xl w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;