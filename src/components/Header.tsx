'use client';
import { useState, useEffect } from 'react';
import { FaWhatsapp, FaInstagram, FaPhone, FaTimes, FaBars } from 'react-icons/fa';
import Link from 'next/link';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-navy/90 backdrop-blur-sm py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <img 
            src="/images/mj_logo.png" 
            alt="MJ Decore Logo" 
            className="h-20 w-auto"
          />
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <li>
            <Link 
              href="/" 
              onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
                // If not on home page, let the default navigation handle it
              }}
              className="text-white hover:text-gold transition-colors text-lg font-medium"
            >
              Home
            </Link>
          </li>
          <Link 
            href="/#about" 
            onClick={(e) => {
              if (window.location.pathname === '/') {
                e.preventDefault();
                const element = document.getElementById('about');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }
            }}
            className="text-white hover:text-gold transition-colors text-lg font-medium"
          >
            About Us
          </Link>
          <div className="relative">
            <button 
              className="text-white hover:text-gold transition-colors text-lg font-medium flex items-center"
              onClick={() => setIsServicesOpen(!isServicesOpen)}
            >
              Our Services
              <svg 
                className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'transform rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isServicesOpen && (
              <div 
                className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <Link href="/services/birthday" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsServicesOpen(false)}>Birthday Parties</Link>
                <Link href="/services/wedding" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsServicesOpen(false)}>Weddings</Link>
                <Link href="/services/corporate" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsServicesOpen(false)}>Corporate Events</Link>
                <Link href="/services/anniversary" className="block px-4 py-2 text-gray-800 hover:bg-gray-100" onClick={() => setIsServicesOpen(false)}>Anniversaries</Link>
              </div>
            )}
          </div>
          <Link 
            href="/#gallery" 
            onClick={(e) => {
              if (window.location.pathname === '/') {
                e.preventDefault();
                const element = document.getElementById('gallery');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }
            }}
            className="text-white hover:text-gold transition-colors text-lg font-medium"
          >
            Gallery
          </Link>
          <Link href="/portfolio" className="text-white hover:text-gold transition-colors text-lg font-medium">
            Portfolio
          </Link>
        </nav>

        {/* Right side - Book Now Button */}
        <div className="flex items-center space-x-4">
          <Link 
            href="#book-now" 
            className="hidden md:block bg-gold text-navy px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-colors"
          >
            Book Now
          </Link>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-navy p-4 shadow-lg">
            <nav className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="block py-2 px-4 text-gray-800 hover:bg-gray-100"
                onClick={(e) => {
                  setIsMenuOpen(false);
                  if (window.location.pathname === '/') {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                Home
              </Link>
              <Link 
                href="/#about" 
                className="text-white hover:text-gold transition-colors py-2 block"
                onClick={(e) => {
                  setIsMenuOpen(false);
                  if (window.location.pathname === '/') {
                    e.preventDefault();
                    const element = document.getElementById('about');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
              >
                About Us
              </Link>
              <div className="border-t border-gray-700 pt-2">
                <button 
                  className="text-white hover:text-gold transition-colors py-2 flex items-center justify-between w-full text-left"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                >
                  <span>Our Services</span>
                  <svg 
                    className={`w-4 h-4 ml-2 transition-transform ${isServicesOpen ? 'transform rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isServicesOpen && (
                  <div className="pl-4 mt-2 space-y-2">
                    <Link 
                      href="#birthday" 
                      className="block text-gray-300 hover:text-gold transition-colors py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Birthday Parties
                    </Link>
                    <Link 
                      href="#wedding" 
                      className="block text-gray-300 hover:text-gold transition-colors py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Weddings
                    </Link>
                    <Link 
                      href="#corporate" 
                      className="block text-gray-300 hover:text-gold transition-colors py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Corporate Events
                    </Link>
                    <Link 
                      href="#anniversary" 
                      className="block text-gray-300 hover:text-gold transition-colors py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Anniversaries
                    </Link>
                  </div>
                )}
              </div>
              <Link 
                href="/#gallery" 
                className="text-white hover:text-gold transition-colors py-2 block"
                onClick={(e) => {
                  setIsMenuOpen(false);
                  if (window.location.pathname === '/') {
                    e.preventDefault();
                    const element = document.getElementById('gallery');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
              >
                Gallery
              </Link>
              <Link 
                href="#book-now" 
                className="bg-gold text-navy px-6 py-2 rounded-full font-medium text-center hover:bg-opacity-90 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Now
              </Link>
            </nav>
          </div>
        )}
      </div>

      {/* Floating Social Icons */}
      <div className="fixed right-6 bottom-6 z-50 flex flex-col items-end space-y-4">
        {isDrawerOpen && (
          <div className="flex flex-col space-y-4 mb-4 animate-fade-in">
            <a 
              href="https://wa.me/1234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={24} />
            </a>
            <a 
              href="https://instagram.com/partytimeevents" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              aria-label="Instagram"
            >
              <FaInstagram size={24} />
            </a>
            <a 
              href="tel:+1234567890" 
              className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              aria-label="Call us"
            >
              <FaPhone size={20} />
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
