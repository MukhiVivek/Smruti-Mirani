import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/expeditions/Hero';
import WhySection from '../components/expeditions/WhySection';
import ExperienceSection from '../components/expeditions/ExperienceSection';
import WhoSection from '../components/expeditions/WhoSection';
import DatesSection from '../components/expeditions/DatesSection';
import TestimonialsSection from '../components/expeditions/TestimonialsSection';
import FinalNote from '../components/expeditions/FinalNote';
import { CheckCircle2 } from 'lucide-react';

const ExpeditionsLanding = () => {
  return (
    <div className="font-sans">
      {/* White header that scrolls with content */}
      <div className="w-full bg-white py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src="https://i.imgur.com/wkWaqbV.png" 
                alt="Deep Dive with Smruti" 
                className="h-[3.4rem] w-auto"
              />
            </Link>
          </div>
        </div>
      </div>

      <Hero />
      <WhySection />
      <ExperienceSection />
      <div className="bg-white">
        <WhoSection />
      </div>
      <DatesSection />
      <div className="bg-white">
        <TestimonialsSection />
      </div>

      {/* Why Me Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-brand-darker mb-8">Lastly, why join me?</h2>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-medium flex-shrink-0 mt-1" />
                  <span className="text-2xl text-brand-dark">One of the First Indian women to freedive 40m on a single breath</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-medium flex-shrink-0 mt-1" />
                  <span className="text-2xl text-brand-dark">IIT Bombay engineer turned ocean guide</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-medium flex-shrink-0 mt-1" />
                  <span className="text-2xl text-brand-dark">35+ lives transformed through breath, depth, and presence</span>
                </li>
              </ul>
              <p className="text-2xl text-brand-dark">
                Everyone has something they're carrying. I was too - now I want to hold space while you release what's not yours to carry.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://i.imgur.com/nCnJdQS.jpeg"
                alt="Smruti Mirani"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <FinalNote />

      {/* Footer Links */}
      <div className="bg-brand-darker text-white py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center items-center gap-4 text-center">
            <p>&copy; {new Date().getFullYear()} Smruti Mirani</p>
            <span className="text-brand-light">|</span>
            <Link to="/" className="text-white hover:text-brand-light transition-colors">
              Home
            </Link>
            <span className="text-brand-light">|</span>
            <Link to="/terms" className="text-white hover:text-brand-light transition-colors">
              Terms & Conditions
            </Link>
            <span className="text-brand-light">|</span>
            <Link to="/privacy" className="text-white hover:text-brand-light transition-colors">
              Privacy Policy
            </Link>
            <span className="text-brand-light">|</span>
            <Link to="/cancellation" className="text-white hover:text-brand-light transition-colors">
              Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpeditionsLanding;