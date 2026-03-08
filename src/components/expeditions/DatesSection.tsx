import React, { useState } from 'react';
import { Calendar, Plane, Users, Waves, Sunrise, CheckCircle2, ChevronUp, ChevronDown } from 'lucide-react';

const DatesSection = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section id="dates" className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-darker">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">Upcoming Expeditions of 2025</h2>
          <p className="text-2xl text-brand-light max-w-3xl mx-auto">
            Each expedition is crafted for deep transformation. Pick the one that calls to you.
          </p>
        </div>

        <div className="space-y-6">
          {[
            {
              monthYear: "October, 2025",
              title: "7-Day Deep Reset in the Maldives",
              dates: [
                {
                  date: "Oct 13 to Oct 19, 2025",
                  location: "Male, Maldives",
                  spots: "Max 30 spots"
                }
              ],
              price: "INR 1,25,000 to 1,75,000",
              icon: <Waves className="w-6 h-6" />,
              features: [
                "Morning freediving or scuba (choose your style)",
                "Evening workshops and sunset ceremonies",
                "All-inclusive: stay, food, transfers, gear",
                "Perfect for beginners and experienced alike",
                "Focused on emotional release and renewal"
              ]
            },
            {
              monthYear: "December, 2025",
              title: "7-Day Deep Reset in Lakshadweep",
              dates: [
                {
                  date: "Dec 13 to Dec 19, 2025",
                  location: "Agatti, Lakshadweep",
                  spots: "Max 15 spots"
                },
                {
                  date: "Dec 21 to Dec 27, 2025",
                  location: "Agatti, Lakshadweep",
                  spots: "Max 15 spots"
                }
              ],
              price: "INR 90,000 to 1,25,000",
              icon: <Sunrise className="w-6 h-6" />,
              features: [
                "Intimate group for deeper transformation",
                "Advanced breathwork and meditation",
                "Personal coaching sessions included",
                "Extended water time and practice",
                "Focus on mastery and inner work"
              ]
            }
          ].map((expedition, index) => (
            <div 
              key={index} 
              className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="p-8">
                <div className="flex items-center gap-3 text-brand-light mb-4">
                  {expedition.icon}
                  <span className="text-xl font-medium">{expedition.monthYear}</span>
                </div>
                
                <div className="flex justify-between items-start">
                  <h3 className="text-3xl font-bold text-white">{expedition.title}</h3>
                  <span className="text-3xl font-bold text-white">{expedition.price}</span>
                </div>

                <div className="space-y-4 mt-4">
                  {expedition.dates.map((dateInfo, idx) => (
                    <div key={idx} className="grid grid-cols-3 gap-4">
                      <div className="flex items-center gap-2 text-brand-light">
                        <Calendar className="w-5 h-5" />
                        <span className="text-xl">{dateInfo.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-brand-light">
                        <Plane className="w-5 h-5" />
                        <span className="text-xl">{dateInfo.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-brand-light">
                        <Users className="w-5 h-5" />
                        <span className="text-xl">{dateInfo.spots}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => toggleCard(index)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-white hover:text-brand-light border border-white hover:border-brand-light rounded-lg transition-colors duration-300"
                  >
                    Tell Me More
                    {expandedCard === index ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className={`overflow-hidden transition-all duration-300 ${
                  expandedCard === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="pt-6 space-y-6 border-t border-white/20 mt-6">
                    <ul className="space-y-3">
                      {expedition.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-brand-light flex-shrink-0 mt-1" />
                          <span className="text-xl text-brand-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-center">
                      <a
                        href="https://calendly.com/smrutimirani/deep-reset"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-3 bg-coral-500 text-white rounded-lg text-xl font-medium hover:bg-coral-600 transition-colors"
                      >
                        I'm Ready. Let's Talk
                      </a>
                    </div>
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

export default DatesSection;