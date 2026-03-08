import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const WhoSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-brand-darker mb-12 text-center">Is this for me?</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-brand-darker mb-6 text-center">This Is For You If:</h3>
            <ul className="space-y-4">
              {[
                "You're craving something real — not just another holiday",
                "You're navigating a transition or a stuck phase",
                "You want to reconnect with your body, breath, and sense of self",
                "You're done waiting for 'the right time' and are ready now."
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="w-8 h-8 text-brand-medium flex-shrink-0 mt-1" strokeWidth={1.5} />
                  <span className="text-xl text-brand-dark">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-brand-darker mb-6 text-center">This Is Not For You If:</h3>
            <ul className="space-y-4">
              {[
                "You want a jam-packed itinerary",
                "You're not open to self-reflection and sitting with uncomfortable emotions",
                "You're looking for luxury and Instagrammable moments only",
                "You're still saying 'someday' or 'one day'."
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <XCircle className="w-8 h-8 text-coral-500 flex-shrink-0 mt-1" strokeWidth={1.5} />
                  <span className="text-xl text-brand-dark">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoSection;