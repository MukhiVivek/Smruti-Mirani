import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Experiences from '../components/Experiences';
import About from '../components/About';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';

function Home() {
  return (
    <div className="font-sans">
      <Navbar />
      <div className="bg-brand-darker h-screen fixed inset-0 -z-10"></div>
      <main>
        <Hero />
        <div id="experiences">
          <Experiences />
        </div>
        <div id="about">
          <About />
        </div>
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

export default Home;