import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Twitter } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Store in localStorage for now (will connect to backend later)
    const contacts = JSON.parse(localStorage.getItem('techtwins_contacts') || '[]');
    contacts.push({
      ...formData,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('techtwins_contacts', JSON.stringify(contacts));
    
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-container bg-black">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Let's Collaborate</h2>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          Ready to transform your ideas into intelligent solutions? Get in touch with us today.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="glow-card p-8 md:p-12 space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white/80 mb-2 text-sm font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-[#00FFD1] transition-colors duration-300"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-white/80 mb-2 text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-[#00FFD1] transition-colors duration-300"
                placeholder="your@email.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-white/80 mb-2 text-sm font-medium">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-[#00FFD1] transition-colors duration-300 resize-none"
              placeholder="Tell us about your project..."
            />
          </div>
          <button
            type="submit"
            className="btn-primary w-full md:w-auto"
          >
            Send Message
            <Send size={20} />
          </button>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#00FFD1] text-center font-medium"
            >
              Thank you! We'll get back to you soon.
            </motion.div>
          )}
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 mt-12"
        >
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 border border-white/20 flex items-center justify-center hover:border-[#00FFD1] hover:bg-[#00FFD1]/10 transition-all duration-300">
            <Github size={24} className="text-white/70 hover:text-[#00FFD1] transition-colors" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 border border-white/20 flex items-center justify-center hover:border-[#00FFD1] hover:bg-[#00FFD1]/10 transition-all duration-300">
            <Linkedin size={24} className="text-white/70 hover:text-[#00FFD1] transition-colors" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 border border-white/20 flex items-center justify-center hover:border-[#00FFD1] hover:bg-[#00FFD1]/10 transition-all duration-300">
            <Twitter size={24} className="text-white/70 hover:text-[#00FFD1] transition-colors" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;