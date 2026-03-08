import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  isCompact?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isCompact = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const baseHeight = isCompact ? "h-[3.5rem]" : "h-[3.9rem]";
  const basePadding = isCompact 
    ? `${isScrolled ? 'py-0.5' : 'py-1.5'}` 
    : `${isScrolled ? 'py-1' : 'py-2'}`;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md' : 'bg-white'
    } ${basePadding}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="https://i.imgur.com/wkWaqbV.png" 
              alt="Deep Dive with Smruti" 
              className={`w-auto ${baseHeight}`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            {isHomePage ? (
              <>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="font-medium transition-all duration-300 hover:scale-110 text-xl text-brand-darker hover:text-brand-medium"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('experiences')} 
                  className="font-medium transition-all duration-300 hover:scale-110 text-xl text-brand-darker hover:text-brand-medium"
                >
                  Experiences
                </button>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="font-medium transition-all duration-300 hover:scale-110 text-xl text-brand-darker hover:text-brand-medium"
                >
                  About
                </button>
              </>
            ) : (
              <Link to="/" className="font-medium transition-all duration-300 hover:scale-110 text-xl text-brand-darker hover:text-brand-medium">
                Home
              </Link>
            )}
            <Link 
              to="/contact" 
              className="px-5 py-1.5 rounded-lg font-medium transition-all duration-300 shadow-md bg-brand-darker text-white hover:scale-110 text-xl"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-brand-darker" />
            ) : (
              <Menu className="w-5 h-5 text-brand-darker" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-xl">
          <div className="px-4 py-4 space-y-3">
            {isHomePage ? (
              <>
                <button 
                  onClick={() => {
                    scrollToSection('home');
                    setIsMenuOpen(false);
                  }}
                  className="block w-full px-4 py-2 text-xl font-medium text-brand-darker hover:bg-brand-light/10 hover:scale-110 rounded-lg transition-all duration-300"
                >
                  Home
                </button>
                <button 
                  onClick={() => {
                    scrollToSection('experiences');
                    setIsMenuOpen(false);
                  }}
                  className="block w-full px-4 py-2 text-xl font-medium text-brand-darker hover:bg-brand-light/10 hover:scale-110 rounded-lg transition-all duration-300"
                >
                  Experiences
                </button>
                <button 
                  onClick={() => {
                    scrollToSection('about');
                    setIsMenuOpen(false);
                  }}
                  className="block w-full px-4 py-2 text-xl font-medium text-brand-darker hover:bg-brand-light/10 hover:scale-110 rounded-lg transition-all duration-300"
                >
                  About
                </button>
              </>
            ) : (
              <Link 
                to="/"
                className="block w-full px-4 py-2 text-xl font-medium text-brand-darker hover:bg-brand-light/10 hover:scale-110 rounded-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
            )}
            <Link 
              to="/contact"
              className="block w-full px-4 py-2 rounded-lg bg-brand-darker text-white font-medium hover:scale-110 transition-all duration-300 shadow-md text-xl"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;