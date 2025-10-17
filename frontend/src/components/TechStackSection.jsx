import React from 'react';
import { motion } from 'framer-motion';
import { mockTechStack } from '../data/mock';

const TechStackSection = () => {
  return (
    <section id="stack" className="section-container bg-black">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Technologies We Use</h2>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          Powered by the most advanced and reliable technologies in the industry
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, staggerChildren: 0.1 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 max-w-6xl mx-auto"
      >
        {mockTechStack.map((tech, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.1, y: -10 }}
            className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 hover:border-[#00FFD1]/50 transition-all duration-300 group cursor-pointer"
          >
            <img
              src={tech.logo}
              alt={tech.name}
              className="w-16 h-16 object-contain mb-4 filter grayscale group-hover:grayscale-0 transition-all duration-300"
            />
            <span className="text-white/70 text-sm font-medium group-hover:text-[#00FFD1] transition-colors duration-300">
              {tech.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TechStackSection;