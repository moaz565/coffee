
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const transition = { duration: 0.5, ease: 'easeInOut' };

  return (
    <>
      <motion.nav
        layout
        transition={transition}
        className={`fixed z-50 flex flex-row flex-nowrap items-center justify-between px-6 md:px-8 py-4 ${isScrolled
          ? 'bg-[#3b2f28] w-full top-0 left-0 rounded-none shadow-md md:top-4 md:left-0 md:right-0 md:mx-auto md:w-[90%] md:max-w-6xl md:rounded-[50px] md:shadow-lg'
          : 'bg-transparent w-full top-0 left-0'
          }`}
      >
        {/* Logo */}
        <motion.div
          layout="position"
          transition={transition}
          className="text-xl md:text-2xl font-bold tracking-widest serif uppercase text-white cursor-pointer hover:opacity-80 transition-opacity duration-300"
        >
          Artisan Roast
        </motion.div>

        {/* Desktop Navigation Links */}
        <motion.div
          layout="position"
          transition={transition}
          className={`hidden md:flex space-x-8 font-medium transition-colors duration-500 ${isScrolled ? 'text-[#dbb483]' : 'text-white'
            }`}
        >
          <a href="#origins" className="hover:text-white transition-colors">Origins</a>
          <a href="#menu" className="hover:text-white transition-colors">Menu</a>
          <a href="#story" className="hover:text-white transition-colors">Our Story</a>
        </motion.div>

        {/* Desktop CTA Button */}
        <motion.button
          layout="position"
          transition={transition}
          className={`hidden md:block px-8 py-3 rounded-full font-bold transform hover:scale-105 active:scale-95 transition-colors duration-500 ${isScrolled
            ? 'bg-[#dbb483] text-white hover:bg-white hover:text-[#3b2f28]'
            : 'bg-white text-[#3b2f28] hover:bg-[#dbb483] hover:text-white'
            }`}
        >
          Reserve Table
        </motion.button>

        {/* Mobile Hamburger Icon */}
        <div
          className="block md:hidden text-white cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#3b2f28] flex flex-col items-center justify-center space-y-8 text-white md:hidden">
          <button className="absolute top-6 right-6 text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <a href="#origins" className="text-2xl font-serif" onClick={() => setIsMobileMenuOpen(false)}>Origins</a>
          <a href="#menu" className="text-2xl font-serif" onClick={() => setIsMobileMenuOpen(false)}>Menu</a>
          <a href="#story" className="text-2xl font-serif" onClick={() => setIsMobileMenuOpen(false)}>Our Story</a>
          <button className="px-8 py-3 bg-[#dbb483] text-white rounded-full font-bold">
            Reserve Table
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
