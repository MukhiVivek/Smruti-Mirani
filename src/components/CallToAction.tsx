import React from 'react';
import { MessageCircle } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center">
          {/* WhatsApp Community */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 max-w-xl w-full">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-brand-light/10 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-brand-medium" />
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-brand-darker">
                  Join Our Inner Circle
                </h3>
                <p className="text-xl text-brand-dark">
                  Be part of an exclusive WhatsApp community where ocean enthusiasts share their journey. Get early access to expeditions, special rates, and intimate updates from Smruti's adventures.
                </p>
              </div>
              <a
                href="https://chat.whatsapp.com/BiiV1mdtWKN6dUp6Y00v2F"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 bg-coral-500 text-white rounded-lg text-xl font-medium hover:bg-coral-600 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Join the Community
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;