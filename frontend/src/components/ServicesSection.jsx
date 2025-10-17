import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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
  const { scrollYProgress } = useScroll();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section id="services" className="section-container bg-black relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#00FFD1]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#00FFD1]/20 rounded-full blur-3xl" />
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
          Our Expertise
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-white/70 text-lg max-w-3xl mx-auto"
        >
          Comprehensive technology solutions powered by artificial intelligence and modern development practices
        </motion.p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto relative z-10"
      >
        {mockServices.map((service, index) => {
          const IconComponent = iconMap[service.icon];
          return (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                boxShadow: '0 0 40px rgba(0, 255, 209, 0.4)',
                transition: { duration: 0.3 }
              }}
              className="glow-card p-8 space-y-4 group cursor-pointer"
            >
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6, type: 'spring', stiffness: 200 }}
                viewport={{ once: true }}
                whileHover={{ rotate: 360, scale: 1.2 }}
                className="w-16 h-16 bg-[#00FFD1]/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#00FFD1]/20"
              >
                <IconComponent size={32} className="text-[#00FFD1]" />
              </motion.div>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-white"
              >
                {service.title}
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-white/70 leading-relaxed"
              >
                {service.description}
              </motion.p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default ServicesSection;