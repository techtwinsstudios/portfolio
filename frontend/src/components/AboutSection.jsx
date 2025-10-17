import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2 } from 'lucide-react';

const AboutSection = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Who We Are</h2>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          Tech Twins is a cutting-edge technology agency specializing in artificial intelligence and full-stack development. We transform innovative ideas into intelligent, scalable solutions.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <motion.div
          {...fadeInUp}
          viewport={{ once: true }}
          className="glow-card p-8 space-y-4"
        >
          <div className="w-16 h-16 bg-[#00FFD1]/10 flex items-center justify-center mb-4">
            <Brain size={32} className="text-[#00FFD1]" />
          </div>
          <h3 className="text-2xl font-bold text-white">AI & Machine Learning</h3>
          <p className="text-white/70 leading-relaxed">
            Expertise in deep learning, reinforcement learning, and neural network architectures. We build intelligent systems that learn, adapt, and evolve with your business needs.
          </p>
        </motion.div>

        <motion.div
          {...fadeInUp}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glow-card p-8 space-y-4"
        >
          <div className="w-16 h-16 bg-[#00FFD1]/10 flex items-center justify-center mb-4">
            <Code2 size={32} className="text-[#00FFD1]" />
          </div>
          <h3 className="text-2xl font-bold text-white">Full-Stack Development</h3>
          <p className="text-white/70 leading-relaxed">
            Modern web applications built with cutting-edge technologies. From responsive frontends to robust backends, we create scalable solutions that drive results.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;