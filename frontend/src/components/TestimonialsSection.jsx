import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { mockTestimonials } from '../data/mock';

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-container relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.03 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00FFD1]/10 rounded-full blur-3xl" />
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
          Client Testimonials
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-white/70 text-lg max-w-3xl mx-auto"
        >
          Hear what our clients say about working with Tech Twins
        </motion.p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
        {mockTestimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 80, rotateY: -30 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ 
              y: -10, 
              scale: 1.03,
              boxShadow: '0 0 40px rgba(0, 255, 209, 0.3)',
              transition: { duration: 0.3 }
            }}
            className="glow-card p-8 space-y-6"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.2 + 0.3, duration: 0.6, type: 'spring' }}
              viewport={{ once: true }}
            >
              <Quote size={40} className="text-[#00FFD1]/30" />
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.2 + 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-white/80 leading-relaxed italic"
            >
              "{testimonial.content}"
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 + 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 pt-4 border-t border-white/10"
            >
              <motion.img
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: index * 0.2 + 0.6, duration: 0.4, type: 'spring' }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, rotate: 360 }}
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <motion.h4 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 + 0.7, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="text-white font-semibold"
                >
                  {testimonial.name}
                </motion.h4>
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.2 + 0.8, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="text-white/50 text-sm"
                >
                  {testimonial.role}
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;