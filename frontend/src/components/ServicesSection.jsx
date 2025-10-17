import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Zap, Network, Code, Settings } from 'lucide-react';
import { mockServices } from '../data/mock';

const iconMap = {
  brain: Brain,
  cpu: Cpu,
  zap: Zap,
  network: Network,
  code: Code,
  settings: Settings
};

const ServicesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="services" className="section-container bg-black">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Our Expertise</h2>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          Comprehensive technology solutions powered by artificial intelligence and modern development practices
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {mockServices.map((service) => {
          const IconComponent = iconMap[service.icon];
          return (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className="glow-card p-8 space-y-4 group"
            >
              <div className="w-16 h-16 bg-[#00FFD1]/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#00FFD1]/20">
                <IconComponent size={32} className="text-[#00FFD1]" />
              </div>
              <h3 className="text-xl font-bold text-white">{service.title}</h3>
              <p className="text-white/70 leading-relaxed">{service.description}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ServicesSection;