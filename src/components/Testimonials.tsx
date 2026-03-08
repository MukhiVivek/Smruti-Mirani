import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "I touched 20 meters and held my breath for over 3 minutes — something I never imagined doing. With Smruti's calm energy and discipline, I found my flow. Freediving became grounding, therapeutic, and powerful. She helped me see: I'm more capable than I believed. Forever grateful.",
      author: "Jayavanth Jadhav",
      title: "Artist",
      link: "https://www.instagram.com/p/DI_uFo1ysUe/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
    },
    {
      quote: "What began as a coincidence turned into one of the most unforgettable experiences of my life. Smruti is a patient, perceptive guide who knows just when to push and when to ground you. If you're considering freediving, start your journey with Smruti—you'll be in the best hands.",
      author: "Anne Miranda",
      title: "HR by Day"
    },
    {
      quote: "I had never been in the ocean before. On Day 1, I panicked and gave up. But with Smruti's guidance and belief, I visualised, prepared, and dove 7 meters deep—without oxygen. At 59, I faced my fear and found freedom. The best three days of my life.",
      author: "Sandeep Anand",
      title: "59 YO champ",
      link: "https://www.linkedin.com/posts/smruti-mirani_first-time-in-my-life-what-i-am-doing-recording-activity-7289513827337977856-CmZZ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAAhiIgMBRbIhjscSQUNO4jwFSJO23p_LG1c"
    }
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white relative">
      {/* Wave decoration */}
      <div className="absolute top-0 left-0 w-full overflow-hidden h-20">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="absolute bottom-0 w-full h-20 text-blue-50 fill-current"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-darker mb-6">What People Say</h2>
          <div className="h-1 w-20 bg-coral-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const TestimonialContent = () => (
              <div className="space-y-6">
                <div className="w-12 h-12 bg-brand-light/10 rounded-full flex items-center justify-center">
                  <svg 
                    className="w-6 h-6 text-brand-darker" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-xl leading-relaxed text-brand-dark">
                  {testimonial.quote}
                </p>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-xl font-semibold text-brand-darker">{testimonial.author}</p>
                  <p className="text-xl text-brand-medium">{testimonial.title}</p>
                </div>
              </div>
            );

            return testimonial.link ? (
              <a 
                key={index}
                href={testimonial.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-110"
              >
                <TestimonialContent />
              </a>
            ) : (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-110"
              >
                <TestimonialContent />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;