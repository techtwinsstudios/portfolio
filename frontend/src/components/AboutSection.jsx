import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Brain, Code2 } from 'lucide-react';

const AboutSection = () => {
  const { scrollYProgress } = useScroll();
  
  const fadeInUp = {
    initial: { opacity: 0, y: 80 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: 'easeOut' },
    viewport: { once: true, amount: 0.3 }
  };

  const cardVariants = {
    initial: { opacity: 0, y: 100, rotateX: 45 },
    whileInView: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { 
        duration: 0.8,
        ease: 'easeOut'
      }
    },
    viewport: { once: true, amount: 0.3 }
  };

  return (
    <section id="about" className="section-container relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.03 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#00FFD1]/10 to-transparent" />
      </motion.div>

      <motion.div
        {...fadeInUp}
        className="text-center mb-16 relative z-10"
      >
        <motion.h2 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4 gradient-text"
        >
          Who We Are
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-white/70 text-lg max-w-3xl mx-auto"
        >
          Tech Twins is a cutting-edge technology agency specializing in artificial intelligence and full-stack development. We transform innovative ideas into intelligent, scalable solutions.
        </motion.p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto relative z-10">
        <motion.div
          {...cardVariants}
          whileHover={{ 
            y: -10, 
            scale: 1.02,
            boxShadow: '0 0 40px rgba(0, 255, 209, 0.3)',
            transition: { duration: 0.3 }
          }}
          className="glow-card p-8 space-y-4 perspective-1000"
        >
          <motion.div 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1, rotate: 360 }}
            transition={{ delay: 0.3, duration: 0.6, type: 'spring' }}
            viewport={{ once: true }}
            className="w-16 h-16 bg-[#00FFD1]/10 flex items-center justify-center mb-4"
          >
            <Brain size={32} className="text-[#00FFD1]" />
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-white"
          >
            AI & Machine Learning
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-white/70 leading-relaxed"
          >
            Expertise in deep learning, reinforcement learning, and neural network architectures. We build intelligent systems that learn, adapt, and evolve with your business needs.
          </motion.p>
        </motion.div>

        <motion.div
          {...cardVariants}
          transition={{ delay: 0.2, duration: 0.8 }}
          whileHover={{ 
            y: -10, 
            scale: 1.02,
            boxShadow: '0 0 40px rgba(0, 255, 209, 0.3)',
            transition: { duration: 0.3 }
          }}
          className="glow-card p-8 space-y-4"
        >
          <motion.div 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1, rotate: 360 }}
            transition={{ delay: 0.5, duration: 0.6, type: 'spring' }}
            viewport={{ once: true }}
            className="w-16 h-16 bg-[#00FFD1]/10 flex items-center justify-center mb-4"
          >
            <Code2 size={32} className="text-[#00FFD1]" />
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-white"
          >
            Full-Stack Development
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-white/70 leading-relaxed"
          >
            Modern web applications built with cutting-edge technologies. From responsive frontends to robust backends, we create scalable solutions that drive results.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;