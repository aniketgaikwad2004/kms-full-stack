import React, { useEffect } from 'react';
import { assets } from '../../assets/assets';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Companies = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const companies = [
    { logo: assets.microsoft_logo, name: "Microsoft", color: "#7cbb00" },
    { logo: assets.walmart_logo, name: "Walmart", color: "#0071ce" },
    { logo: assets.accenture_logo, name: "Accenture", color: "#a100ff" },
    { logo: assets.adobe_logo, name: "Adobe", color: "#ff0000" },
    { logo: assets.paypal_logo, name: "Paypal", color: "#003087" }
  ];

  return (
    <div className="pt-16 pb-16 bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
      {/* Subtle background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-50/50 to-white/70 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <p
          className="text-lg text-gray-600 text-center mb-12 font-medium relative"
          data-aos="fade-down"
        >
          Trusted by learners from
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-orange-600 to-yellow-500 rounded-full"></span>
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {companies.map((company, index) => (
            <div
              key={company.name}
              className="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-2"
              data-aos="zoom-in-up"
              data-aos-delay={index * 150}
            >
              {/* Logo container */}
              <div className="relative mb-4 w-24 h-16 flex items-center justify-center">
                {/* Animated glow */}
                <div
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md"
                  style={{ backgroundColor: company.color }}
                ></div>

                {/* Company logo */}
                <img
                  className="w-full h-auto object-contain filter grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-500 ease-out"
                  src={company.logo}
                  alt={company.name}
                />
              </div>

              {/* Company name */}
              <span className="text-sm font-semibold text-gray-600 group-hover:text-gray-900 transition-colors duration-300 text-center">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Companies;
