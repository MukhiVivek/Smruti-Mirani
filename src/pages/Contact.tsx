import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactSection from '../components/Contact';

const Contact = () => {
  return (
    <div className="font-sans">
      <Navbar isCompact={true} />
      <main className="pt-32">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;