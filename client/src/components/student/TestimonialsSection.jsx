import React from 'react';
import { assets, dummyTestimonial } from '../../assets/assets';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateY: 10, rotateX: 5 },
  show: {
    opacity: 1,
    y: 0,
    rotateY: 0,
    rotateX: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const TestimonialsSection = () => {
  return (
    <div className="pb-20 px-6 md:px-16 bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
      <h2 className="text-4xl font-bold text-gray-800 text-center">Testimonials</h2>
      <p className="md:text-lg text-gray-600 mt-3 text-center max-w-2xl mx-auto">
        Hear from our learners as they share their journeys of transformation, success, and how our platform has made a difference in their lives.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-14">
        {dummyTestimonial.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.05, rotateY: 3, rotateX: -2 }}
            className="relative bg-white rounded-3xl shadow-2xl overflow-hidden cursor-pointer transition-transform duration-500 perspective-1000"
          >
            {/* Gradient overlay hover effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-400/30 via-yellow-200/20 to-orange-300/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>

            {/* Profile Section */}
            <div className="flex items-center gap-4 px-6 py-5 bg-white z-10 relative">
              <div className="w-14 h-14 rounded-full border-2 border-orange-400 p-0.5 shadow-md overflow-hidden">
                <img
                  className="w-full h-full object-cover rounded-full"
                  src={testimonial.image}
                  alt={testimonial.name}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{testimonial.name}</h3>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </div>

            {/* Feedback */}
            <div className="p-6 pt-4 z-10 relative">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <img
                    className="h-5 w-5"
                    key={i}
                    src={i < Math.floor(testimonial.rating) ? assets.star : assets.star_blank}
                    alt="star"
                  />
                ))}
              </div>
              <p className="text-gray-600 mt-4">{testimonial.feedback}</p>
            </div>

            {/* Read more button */}
            <div className="px-6 pb-6">
              <a
                href="#"
                className="text-orange-600 font-medium underline hover:text-orange-800 transition-colors"
              >
                Read more
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;
