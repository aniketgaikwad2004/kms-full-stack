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
            🚀 Trusted by 50,000+ Students Worldwide
          </div>
          
          <h1 className="hero-title">
            Learn <span className="gradient-text">Without Limits</span> 
            <br />
            Start Your Journey Today
          </h1>
          
          <p className="hero-description">
            Join millions of learners who have transformed their careers with our 
            industry-leading courses. Get hands-on experience with real-world projects 
            and learn from expert instructors.
          </p>
           
          <SearchBar />
        </div>

        {/* Right Student Photo */}
        <div className="hero-image" ref={imageRef}>
          <div className="image-container">
            <img 
              src={assets.student_hero}
              alt="Happy Student Learning"
              className="student-photo"
            />
            
            {/* Floating Elements */}
            <div className="floating-card card-1">
              <span className="card-icon">📚</span>
              <span>Learning Progress</span>
              <span className="card-progress">85%</span>
            </div>
            
            <div className="floating-card card-2">
              <span className="card-icon">🏆</span>
              <span>Certificates Earned</span>
              <span className="card-progress">12</span>
            </div>
            
            <div className="floating-card card-3">
              <span className="card-icon">⭐</span>
              <span>Course Rating</span>
              <span className="card-progress">4.9/5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;