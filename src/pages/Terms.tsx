import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Terms = () => {
  return (
    <div className="font-sans">
      <Navbar isCompact={true} />
      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-brand-darker mb-8">Terms & Conditions</h1>
          <div className="prose prose-lg max-w-none text-brand-dark space-y-8">
            <p className="text-lg text-brand-medium">Last updated: May 26, 2025</p>
            <p>
              Welcome to smrutimirani.com. These Terms & Conditions ("Terms") govern your use of this website and any experiences, 
              retreats, courses, or communications offered through it. By using this site or signing up for any expedition, 
              you agree to these Terms.
            </p>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">1. What We Offer</h2>
              <p>
                We design and facilitate ocean expeditions and diving experiences that support emotional well-being and 
                personal transformation. While we do our best to provide a seamless and soulful experience, availability 
                is limited, and nature is unpredictable.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">2. Payments & Deposits</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>All prices are listed in USD unless stated otherwise.</li>
                <li>A non-refundable deposit is required to confirm your spot. This will be clearly stated at the time of booking.</li>
                <li>The remaining balance is due by a set date before the expedition. If not paid on time, your spot may be offered to someone else.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">3. Cancellations & Refunds</h2>
              <p>We understand life happens. Our detailed Cancellation & Refund Policy is [linked here]. In short:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Deposits are non-refundable.</li>
                <li>Partial refunds may be issued depending on how far in advance you cancel.</li>
                <li>If we cancel due to weather, safety, or minimum group size not being met, you'll be offered a full refund or alternate date.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">4. Health & Safety</h2>
              <p>
                You are responsible for ensuring that you are physically and mentally fit to participate. Some of our 
                expeditions involve water activities like freediving, snorkeling, or scuba diving. By signing up, you confirm that:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>You're aware of the risks involved</li>
                <li>You'll follow safety instructions at all times</li>
                <li>You've disclosed any relevant medical history to our team</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">5. Nature Is the Boss</h2>
              <p>
                We work in wild, beautiful places. That means we adapt to tides, weather, and the rhythm of the ocean. 
                Itineraries may shift slightly to ensure safety and the best experience.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">6. Respect for People & Place</h2>
              <p>
                We are committed to creating safe, inclusive spaces. We reserve the right to remove any participant whose 
                behavior negatively affects others or the environment — with no refund.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">7. Intellectual Property</h2>
              <p>
                All content on this site — text, photos, videos, branding — is owned by Smruti Mirani. Please don't use 
                it without permission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">8. Changes to These Terms</h2>
              <p>
                These Terms may be updated at any time. We'll always keep the latest version live here on this page.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">9. Questions?</h2>
              <p>
                Reach us at: <a href="mailto:hello@smrutimirani.com" className="text-brand-medium hover:text-brand-dark">
                hello@smrutimirani.com</a>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;