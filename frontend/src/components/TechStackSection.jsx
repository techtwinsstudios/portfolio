import React from 'react';
import { motion } from 'framer-motion';
import { mockTechStack } from '../data/mock';

const TechStackSection = () => {
  return (
    <section id="stack" className="section-container bg-black relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00FFD1]/20 rounded-full blur-3xl" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-center mb-16 relative z-10"
      >
        <motion.h2 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4 gradient-text"
        >
          Technologies We Use
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-white/70 text-lg max-w-3xl mx-auto"
        >
          Powered by the most advanced and reliable technologies in the industry
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 max-w-6xl mx-auto relative z-10"
      >
        {mockTechStack.map((tech, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              delay: index * 0.08, 
              duration: 0.5,
              type: 'spring',
              stiffness: 200
            }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ 
              scale: 1.2, 
              y: -15,
              rotate: [0, -5, 5, 0],
              transition: { duration: 0.3 }
            }}
            className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 hover:border-[#00FFD1]/50 transition-all duration-300 group cursor-pointer"
          >
            <motion.img
              src={tech.logo}
              alt={tech.name}
              className="w-16 h-16 object-contain mb-4 filter grayscale group-hover:grayscale-0 transition-all duration-300"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            />
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.08 + 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-white/70 text-sm font-medium group-hover:text-[#00FFD1] transition-colors duration-300"
            >
              {tech.name}
            </motion.span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TechStackSection;