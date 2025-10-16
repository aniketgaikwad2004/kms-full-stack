import React, { useEffect, useRef } from 'react';
import { assets } from '../../assets/assets'; 
import './Hero.css';
import SearchBar from './SearchBar';

const Hero = () => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    if (imageRef.current) observer.observe(imageRef.current);
    if (contentRef.current) observer.observe(contentRef.current);

    return () => {
      if (heroRef.current) observer.unobserve(heroRef.current);
      if (imageRef.current) observer.unobserve(imageRef.current);
      if (contentRef.current) observer.unobserve(contentRef.current);
    };
  }, []);

  return (
    <div className="hero-section" ref={heroRef}>
      <div className="hero-container">
        {/* Left Content */}
        <div className="hero-content" ref={contentRef}>
          <div className="hero-badge">
            🚀 Trusted by 50,000+ Developers Worldwide
          </div>
          
          <h1 className="hero-title">
            Build <span className="gradient-text">Real Projects</span> 
            <br />
            Start Your Coding Journey Today
          </h1>
          
          <p className="hero-description">
            Join thousands of developers who have transformed their skills with our 
            project-based learning platform. Get hands-on experience with real-world projects 
            and learn from industry experts.
          </p>
           
          <SearchBar />
        </div>

        {/* Right Developer Photo */}
        <div className="hero-image" ref={imageRef}>
          <div className="image-container">
            <img 
              src={assets.student_hero}
              alt="Developer Working on Projects"
              className="student-photo"
            />
            
            {/* Floating Elements */}
            <div className="floating-card card-1">
              <span className="card-icon">💻</span>
              <span>Projects Completed</span>
              <span className="card-progress">24</span>
            </div>
            
            <div className="floating-card card-2">
              <span className="card-icon">🏆</span>
              <span>Skills Mastered</span>
              <span className="card-progress">15</span>
            </div>
            
            <div className="floating-card card-3">
              <span className="card-icon">⭐</span>
              <span>Project Rating</span>
              <span className="card-progress">4.8/5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;