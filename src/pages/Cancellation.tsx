import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Cancellation = () => {
  return (
    <div className="font-sans">
      <Navbar isCompact={true} />
      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-brand-darker mb-8">Booking & Cancellation Policy</h1>
          <div className="prose prose-lg max-w-none text-brand-dark space-y-8">
            <p className="text-lg text-brand-medium">Last updated: May 26, 2025</p>
            <p>
              Welcome to this ocean-led adventure — raw, deep, soulful. We keep things simple and sacred here, 
              so here are a few essentials to know before you book your spot:
            </p>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">Deposits & Payments</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>A non-refundable deposit of 25%–30% is required to confirm your spot.</li>
                <li>This deposit is not transferable to another person (every guest is carefully vetted).</li>
                <li>
                  In select expeditions, you may be asked to complete full payment in advance; 
                  others may allow on-location payments (cash/card).
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">Refunds & Reschedules</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  We do not offer refunds under any circumstances — including for personal emergencies, 
                  travel delays, or weather disruptions.
                </li>
                <li>
                  However, if you cancel at least 30 days before your trip, and your reason is genuine, 
                  you may request to transfer your booking to another expedition, subject to availability 
                  and a small administrative fee.
                </li>
                <li>If you cancel within 30 days, the deposit and any amount paid will be forfeited.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">Weather & Logistics</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>We partner with trusted local teams and do our best to ensure everything flows.</li>
                <li>
                  Nature, however, has her moods. In case of weather-related changes or cancellations, 
                  we cannot offer refunds, but we will do our best to provide alternatives where possible.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">Member Perks</h2>
              <p>
                If you're part of our inner member circle (soon to launch), you'll enjoy greater flexibility, 
                early access, and exclusive reschedule options.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-darker mt-8 mb-4">Why This Policy Exists</h2>
              <p>
                Every trip involves advance bookings, partner commitments, and small-group intimacy. 
                A last-minute cancellation often means a lost opportunity for someone else — and a direct 
                cost to the experience we're building.
              </p>
              <p className="mt-4">
                We ask that you book mindfully, and reach out if you're ever unsure. We're human too — 
                and always open to listening.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cancellation;