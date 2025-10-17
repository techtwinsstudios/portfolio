import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`dark-header ${scrolled ? 'scrolled' : ''}`}
    >
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="dark-logo"
      >
        Tech Twins
      </motion.div>
      
      <motion.nav 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="dark-nav hidden md:flex"
      >
        {['hero', 'about', 'services', 'projects', 'stack', 'contact'].map((section, index) => (
          <motion.button
            key={section}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
            whileHover={{ y: -3, color: '#FFFFFF' }}
            onClick={() => scrollToSection(section)}
            className="dark-nav-link"
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </motion.button>
        ))}
      </motion.nav>

      <motion.button 
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.4, type: 'spring' }}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        className="md:hidden text-white"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </motion.button>

      {mobileMenuOpen && (
        <div className="absolute top-[70px] left-0 w-full bg-black border-b border-gray-800 md:hidden">
          <nav className="flex flex-col p-6 gap-4">
            <button onClick={() => scrollToSection('hero')} className="dark-nav-link text-left">Home</button>
            <button onClick={() => scrollToSection('about')} className="dark-nav-link text-left">About</button>
            <button onClick={() => scrollToSection('services')} className="dark-nav-link text-left">Services</button>
            <button onClick={() => scrollToSection('projects')} className="dark-nav-link text-left">Projects</button>
            <button onClick={() => scrollToSection('stack')} className="dark-nav-link text-left">Stack</button>
            <button onClick={() => scrollToSection('contact')} className="dark-nav-link text-left">Contact</button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;