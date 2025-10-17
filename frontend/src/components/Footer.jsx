import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-[1600px] mx-auto px-[7.6923%]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">Tech Twins</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Innovating the future with AI & Full-Stack Development. Transforming ideas into intelligent digital solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button onClick={() => scrollToSection('about')} className="block text-white/60 hover:text-[#00FFD1] transition-colors text-sm">About</button>
              <button onClick={() => scrollToSection('services')} className="block text-white/60 hover:text-[#00FFD1] transition-colors text-sm">Services</button>
              <button onClick={() => scrollToSection('projects')} className="block text-white/60 hover:text-[#00FFD1] transition-colors text-sm">Projects</button>
              <button onClick={() => scrollToSection('contact')} className="block text-white/60 hover:text-[#00FFD1] transition-colors text-sm">Contact</button>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/20 flex items-center justify-center hover:border-[#00FFD1] hover:bg-[#00FFD1]/10 transition-all duration-300">
                <Github size={20} className="text-white/70" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/20 flex items-center justify-center hover:border-[#00FFD1] hover:bg-[#00FFD1]/10 transition-all duration-300">
                <Linkedin size={20} className="text-white/70" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/20 flex items-center justify-center hover:border-[#00FFD1] hover:bg-[#00FFD1]/10 transition-all duration-300">
                <Twitter size={20} className="text-white/70" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/50 text-sm">
            © 2025 Tech Twins. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;