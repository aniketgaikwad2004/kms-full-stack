import React from 'react';
import { assets } from '../../assets/assets';
import './Footer.css'; // add this file for animation and hover styles

const Footer = () => {
  return (
    <footer className="footer flex md:flex-row flex-col-reverse items-center justify-between px-[10rem] border-t bg-gradient-to-r from-gray-900/90 to-amber-50 pt-[1rem] pb-[1rem] fade-in">
      
      {/* Logo + Text */}
      <div className='flex items-center gap-4'>
        <img className='hidden md:block w-20 rounded-full' src={assets.logo} alt="logo" />
        <div className='hidden md:block h-7 w-px bg-gray-500/60'></div>
        <p className="py-4 text-center text-xs md:text-sm text-white">
          Copyright 2025s <span className='text-1.3xl'>© Aparaitech.</span>All Right Reserved.
        </p>
      </div>

      {/* Social Icons */}
      <div className='flex items-center gap-3 max-md:mt-4'>
        <a href="#" className="social-icon">
          <img src={assets.facebook_icon} alt="facebook_icon" />
        </a>
        <a href="#" className="social-icon">
          <img src={assets.twitter_icon} alt="twitter_icon" />
        </a>
        <a href="#" className="social-icon">
          <img src={assets.instagram_icon} alt="instagram_icon" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
