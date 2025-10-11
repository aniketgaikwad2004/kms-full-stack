import React from 'react';
import { assets } from '../../assets/assets';
import { motion } from 'framer-motion';

const Footer = () => {
  const footerLinks = ["Home", "About us", "Contact us", "Privacy policy"];

  return (
    <footer className="bg-gray-900 md:px-36 text-left w-full mt-10 relative overflow-hidden">
      {/* Decorative Orange Gradient Circles */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-gradient-to-tr from-orange-400 via-yellow-300 to-orange-300 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-br from-orange-400 via-yellow-200 to-orange-300 rounded-full opacity-15 blur-3xl"></div>

      <div className="flex flex-col md:flex-row items-start px-8 md:px-0 justify-center gap-10 md:gap-32 py-10 border-b border-white/30 relative z-10">

        {/* Logo Section */}
        <div className="flex flex-col md:items-start items-center w-full">
          <img src={assets.logo} alt="logo" className="w-16 rounded-full" />
          <p className="mt-6 text-center md:text-left text-sm text-white/80">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        {/* Company Links */}
        <div className="flex flex-col md:items-start items-center w-full">
          <h2 className="font-semibold text-white mb-5">Company</h2>
          <ul className="flex md:flex-col w-full justify-between text-sm md:space-y-2">
            {footerLinks.map((link, i) => (
              <motion.li 
                key={i} 
                whileHover={{ scale: 1.1, color: "#F97316" }} 
                className="text-white/80 cursor-pointer transition-colors duration-300"
              >
                <a href="#">{link}</a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="hidden md:flex flex-col items-start w-full">
          <h2 className="font-semibold text-white mb-5">Subscribe to our newsletter</h2>
          <p className="text-sm text-white/80">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <div className="flex items-center gap-2 pt-4">
            <input 
              className="border border-gray-500/30 bg-gray-800 text-white placeholder-gray-400 outline-none w-64 h-10 rounded px-3 text-sm focus:ring-2 focus:ring-orange-400 transition-all duration-300" 
              type="email" 
              placeholder="Enter your email" 
            />
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "#F97316" }} 
              className="bg-orange-500 w-28 h-10 text-white rounded font-medium transition-all duration-300"
            >
              Subscribe
            </motion.button>
          </div>
        </div>

      </div>

      <p className="py-4 text-center text-xs md:text-sm text-white/60 relative z-10">
        Copyright 2024 © GreatStack. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
