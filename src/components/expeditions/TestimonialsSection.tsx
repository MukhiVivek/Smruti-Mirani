import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: {
        highlight: "I remembered I'm more capable than I thought I was.",
        rest: "I touched 20 meters underwater in the ocean and held my breath for over 3 minutes, while it rained above us. The best thing about Smruti is how graceful she is in the ocean - calm energy and the perfect balance of discipline and fun. "
      },
      author: "Jayavanth Jadhav",
      title: "Artist, Gen Z",
      image: "https://i.imgur.com/CWCbzNV.jpeg",
      link: "https://www.instagram.com/p/DI_uFo1ysUe/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
    },
    {
      quote: {
        highlight: "At 59, I faced my fear and found freedom.",
        rest: "I had never been in the ocean before. On Day 1, I panicked and gave up. But with Smruti’s guidance and belief, I visualised, prepared, and dove 7 meters deep—without oxygen. At 59, I faced my fear and found freedom. The best three days of my life."
      },
      author: "Sandeep Anand",
      title: "Champ, 59 Years Young",
      image: "https://i.imgur.com/wCeYiwe.jpeg",
      link: "https://www.linkedin.com/posts/smruti-mirani_first-time-in-my-life-what-i-am-doing-recording-activity-7289513827337977856-CmZZ"
    },
    {
      quote: {
        highlight: "Smruti is a patient and perceptive instructor",
        rest: "What began as a coincidence turned into one of the most unforgettable experiences of my life. Smruti is a patient, perceptive instructor who knows just when to push and when to ground you. If you're considering freediving, start your journey with Smruti—you'll be in the best hands."
      },
      author: "Anne Miranda",
      title: "HR by Day",
      image: "https://i.imgur.com/HVps7HL.png"
    },
    {
      quote: {
        highlight: "I've done two expeditions. I’m coming back again.",
        rest: "Studying freediving with Smruti has been the most fulfilling thing I've done this year. She pays close attention, listens deeply, calms you mid-sea, and her encouragement takes you to greater depths. I've dived with her twice already and plan to join again!"
      },
      author: "Jovita George",
      title: "Content Creator, Mermaid",
      image: "https://i.imgur.com/yWv9Uke.jpeg"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-brand-darker mb-12 text-center">Words From The Water</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-brand-light/5 rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col gap-6">
                <div className="aspect-[3/2] w-full rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-6">
                  <blockquote>
                    <p className="text-xl text-brand-dark">
                      <span className="block font-semibold text-2xl text-brand-darker mb-2">"{testimonial.quote.highlight}"</span>
                      <span className="italic">"{testimonial.quote.rest}"</span>
                    </p>
                  </blockquote>
                  <div className="space-y-2">
                    {testimonial.link ? (
                      <a 
                        href={testimonial.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group"
                      >
                        <p className="text-2xl font-semibold text-brand-darker group-hover:text-brand-medium transition-colors">
                          {testimonial.author}
                        </p>
                        <p className="text-lg text-brand-dark">{testimonial.title}</p>
                      </a>
                    ) : (
                      <>
                        <p className="text-2xl font-semibold text-brand-darker">{testimonial.author}</p>
                        <p className="text-lg text-brand-dark">{testimonial.title}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;