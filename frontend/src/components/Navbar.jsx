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
      <div className="dark-logo">Tech Twins</div>
      
      <nav className="dark-nav hidden md:flex">
        <button onClick={() => scrollToSection('hero')} className="dark-nav-link">Home</button>
        <button onClick={() => scrollToSection('about')} className="dark-nav-link">About</button>
        <button onClick={() => scrollToSection('services')} className="dark-nav-link">Services</button>
        <button onClick={() => scrollToSection('projects')} className="dark-nav-link">Projects</button>
        <button onClick={() => scrollToSection('stack')} className="dark-nav-link">Stack</button>
        <button onClick={() => scrollToSection('contact')} className="dark-nav-link">Contact</button>
      </nav>

      <button 
        className="md:hidden text-white"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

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