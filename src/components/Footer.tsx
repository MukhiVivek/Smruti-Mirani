import React from 'react';
import { Instagram, Facebook, Linkedin, Mail, Youtube } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  const handleAboutClick = () => {
    // If we're not on the homepage, navigate to home first
    if (window.location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete then scroll
      setTimeout(() => {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // If already on homepage, just scroll
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-brand-darker text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img 
                src="https://i.imgur.com/eKiUfVv.png" 
                alt="Deep Dive with Smruti"
                className="h-16 w-auto"
              />
            </div>
            <p className="text-white max-w-xs">
              <span className="text-2xl font-bold block">Smruti Mirani</span>
              <span className="text-lg">On a mission to help people live a big, bold life.</span>
            </p>
            <div className="flex space-x-4 pt-2">
              <SocialLink icon={<Instagram size={18} />} href="https://www.instagram.com/smrutimirani/" label="Instagram" />
              <SocialLink icon={<Facebook size={18} />} href="https://www.facebook.com/smrutimirani" label="Facebook" />
              <SocialLink icon={<Linkedin size={18} />} href="https://www.linkedin.com/in/smruti-mirani/" label="LinkedIn" />
              <SocialLink icon={<Youtube size={18} />} href="https://www.youtube.com/channel/UClI3dZvzozpyi98e_tkUmWg" label="YouTube" />
              <SocialLink icon={<Mail size={18} />} href="mailto:hello@smrutimirani.com" label="Email" />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Experiences</h3>
            <ul className="space-y-2">
              <FooterLink to="/expeditions">7-Day Ocean Reset</FooterLink>
              <FooterLink to="/contact">Workshops</FooterLink>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li className="inline">
                <button 
                  onClick={handleAboutClick}
                  className="text-lg text-white hover:text-brand-light transition-colors"
                >
                  About Smruti
                </button>
              </li>
              <FooterLink to="/contact">Contact Smruti</FooterLink>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-dark mt-12 pt-8 text-center text-white text-base flex flex-wrap justify-center items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Smruti Mirani</p>
          <span className="text-brand-light">|</span>
          <FooterLink to="/terms">Terms & Conditions</FooterLink>
          <span className="text-brand-light">|</span>
          <FooterLink to="/privacy">Privacy Policy</FooterLink>
          <span className="text-brand-light">|</span>
          <FooterLink to="/cancellation">Cancellation Policy</FooterLink>
        </div>
      </div>
    </footer>
  );
};

interface SocialLinkProps {
  icon: React.ReactNode;
  href: string;
  label: string;
}

const SocialLink: React.FC<SocialLinkProps> = ({ icon, href, label }) => {
  return (
    <a 
      href={href} 
      className="w-8 h-8 rounded-full bg-brand-dark flex items-center justify-center hover:bg-brand-medium transition-colors text-white"
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon}
    </a>
  );
};

interface FooterLinkProps {
  to: string;
  children: React.ReactNode;
}

const FooterLink: React.FC<FooterLinkProps> = ({ to, children }) => {
  return (
    <li>
      <Link to={to} className="text-lg text-white hover:text-brand-light transition-colors">
        {children}
      </Link>
    </li>
  );
};

export default Footer;