import React from 'react';
import { assets } from '../../assets/assets';
import { motion } from 'framer-motion';

const CallToAction = () => {

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-4 pt-10 pb-24 px-50 md:px-0 bg-gradient-to-r from-orange-50 via-white to-orange-50"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Heading */}
      <motion.h1
        variants={fadeUp}
        className="md:text-4xl text-xl text-gray-800 font-semibold text-center"
      >
        Learn anything, anytime, anywhere
      </motion.h1>

      {/* Subtext */}
      <motion.p
        variants={fadeUp}
        className="text-gray-500 sm:text-sm text-center max-w-xl"
      >
        Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id veniam aliqua proident excepteur commodo do ea.
      </motion.p>

      {/* Buttons */}
      <motion.div 
        variants={fadeUp}
        className="flex flex-col sm:flex-row items-center gap-4 mt-6"
      >
        {/* Primary Button */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0px 10px 25px rgba(249, 115, 22, 0.4)' }}
          className="px-10 py-3 rounded-full text-white bg-orange-500 hover:bg-orange-600 shadow-md transition-all duration-300 font-medium"
        >
          Get Started
        </motion.button>

        {/* Secondary Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-6 py-3 rounded-full text-orange-500 border-2 border-orange-500 hover:bg-orange-50 hover:border-orange-600 transition-all duration-300 font-medium"
        >
          Learn More
          <img src={assets.arrow_icon} alt="arrow_icon" className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default CallToAction;
