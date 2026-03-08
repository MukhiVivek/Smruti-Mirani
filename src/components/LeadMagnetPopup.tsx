import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const LeadMagnetPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      const hasSeenPopup = localStorage.getItem('hasSeenPopup');
      if (!hasSeenPopup) {
        setIsOpen(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    localStorage.setItem('hasSeenPopup', 'true');
    setIsOpen(false);
  };

  const handleClose = () => {
    localStorage.setItem('hasSeenPopup', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full relative animate-fade-in my-8">
        <button
          onClick={handleClose}
          className="absolute right-3 sm:right-4 top-3 sm:top-4 text-gray-500 hover:text-gray-700 transition-colors"
          aria-label="Close popup"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-brand-darker mb-2">
            Ocean Calling? Begin Here.
          </h3>
          <p className="text-lg text-brand-dark">
            Get the beginner's guide to freediving (and scuba diving).
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-base sm:text-lg font-medium text-brand-darker mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-gray-200 focus:border-brand-medium focus:ring-2 focus:ring-brand-light/20 transition-all text-base sm:text-lg"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-base sm:text-lg font-medium text-brand-darker mb-1.5">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-gray-200 focus:border-brand-medium focus:ring-2 focus:ring-brand-light/20 transition-all text-base sm:text-lg"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-base sm:text-lg font-medium text-brand-darker mb-1.5">
              Your Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-gray-200 focus:border-brand-medium focus:ring-2 focus:ring-brand-light/20 transition-all text-base sm:text-lg"
              placeholder="+91 98765 43210"
            />
          </div>

          <div className="flex items-start pt-2">
            <input
              type="checkbox"
              id="consent"
              name="consent"
              required
              className="mt-1 rounded border-gray-300 text-brand-medium focus:ring-brand-light/20"
            />
            <label htmlFor="consent" className="ml-2 text-sm sm:text-base text-brand-dark italic">
              We don't spam, only major updates 2-3x a year.
            </label>
          </div>

          <button
            type="submit"
            className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-coral-500 text-white rounded-lg text-lg sm:text-xl font-medium hover:bg-coral-600 transition-colors mt-4"
          >
            Yes, I'm in!
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadMagnetPopup;