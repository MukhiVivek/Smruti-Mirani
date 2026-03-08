import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Privacy = () => {
  return (
    <div className="font-sans">
      <Navbar isCompact={true} />
      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-brand-darker mb-8">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none text-brand-dark space-y-8">
            <p className="text-lg text-brand-medium">Last updated: May 26, 2025</p>
            <p>
              This Privacy Policy explains how we collect, use, and protect your personal information when you engage with 
              Smruti Mirani's website, expeditions, and experiences.
            </p>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">1. What We Collect</h2>
              <p>When you fill out a form, request a spot on an expedition, or contact us, we may collect:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Social media handle(s)</li>
              </ul>
              <p className="mt-4">
                This helps us stay in touch and support you through the application and expedition journey.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">2. How We Use Your Information</h2>
              <p>We use your details to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Contact you about expeditions, bookings, and logistics</li>
                <li>Send you important updates and reminders</li>
                <li>Share future offerings (only if you opt in)</li>
              </ul>
              <p className="mt-4">
                We may send communication via email or WhatsApp, depending on your preferences.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">3. Cookies + Tracking</h2>
              <p>
                Our website may use cookies or pixels (such as Meta Pixel or Google Analytics) to understand how people 
                engage with the site and improve your experience.
              </p>
              <p className="mt-4">
                We do not sell or share your data with advertisers. If you'd like to opt out of cookies, you can adjust 
                your browser settings at any time.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">4. Your Rights</h2>
              <p>You can request to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>View what data we hold about you</li>
                <li>Update your information</li>
                <li>Ask us to delete your data from our systems</li>
              </ul>
              <p className="mt-4">
                To make a request, just write to{' '}
                <a href="mailto:hello@smrutimirani.com" className="text-brand-medium hover:text-brand-dark">
                  hello@smrutimirani.com
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">5. Data Security</h2>
              <p>
                We store your information securely and use trusted platforms to handle bookings and communication. 
                We're mindful about privacy and only collect what's needed.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">6. Updates</h2>
              <p>
                This policy may be updated occasionally. We'll update the date above if we make changes.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">Questions?</h2>
              <p>
                Reach out anytime at{' '}
                <a href="mailto:hello@smrutimirani.com" className="text-brand-medium hover:text-brand-dark">
                  hello@smrutimirani.com
                </a>
                {' '}— we're here to help.
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg">
                Thank you for trusting us with your journey.<br />
                Smruti Mirani
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;