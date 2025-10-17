import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { mockTestimonials } from '../data/mock';

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Client Testimonials</h2>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          Hear what our clients say about working with Tech Twins
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {mockTestimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="glow-card p-8 space-y-6"
          >
            <Quote size={40} className="text-[#00FFD1]/30" />
            <p className="text-white/80 leading-relaxed italic">
              "{testimonial.content}"
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="text-white font-semibold">{testimonial.name}</h4>
                <p className="text-white/50 text-sm">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;