import React, { useState, useEffect } from 'react';
import './Banner.css';

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Ye humare offers ka data hai jo slide hoga
  const banners = [
    { id: 1, text: "🔥 MEGA MONSOON SALE 🔥", subtext: "Up to 60% OFF on Electronics", bg: "#ff3f6c" },
    { id: 2, text: "👟 STEP UP YOUR STYLE 👟", subtext: "Minimum 40% OFF on Sports Shoes", bg: "#282c3f" },
    { id: 3, text: "🎧 SOUND THAT MATTERS 🎧", subtext: "Premium Headphones starting at ₹999", bg: "#14958f" }
  ];

  // Har 3 second me slider ko aage badhane ka logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div className="banner-container">
      <div 
        className="banner-slider" 
        style={{ transform: `translateX(-${currentSlide * 100}%)`, backgroundColor: banners[currentSlide].bg }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className="banner-slide">
            <h2>{banner.text}</h2>
            <p>{banner.subtext}</p>
            <button className="shop-now-btn">Shop Now</button>
          </div>
        ))}
      </div>
      <div className="banner-dots">
        {banners.map((_, index) => (
          <span 
            key={index} 
            className={`dot ${currentSlide === index ? 'active' : ''}`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Banner;
