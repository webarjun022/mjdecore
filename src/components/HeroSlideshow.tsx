'use client';

import { useEffect, useState } from 'react';

const HeroSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  
  const slides = [
    '/images/event1.jpg',
    '/images/event5.jpg',
    '/images/event2.jpg'
  ];

  useEffect(() => {
    setIsMounted(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 11000);

    return () => clearInterval(interval);
  }, [slides.length]);

  if (!isMounted) {
    return (
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/event1.jpg)',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-navy/50"></div>
      </div>
    );
  }

  return (
    <>
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${slide})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            transform: index === currentSlide ? 'scale(1)' : 'scale(1.05)',
            transition: 'all 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
          aria-hidden={index !== currentSlide}
        >
          <div className="absolute inset-0 bg-navy/50 transition-opacity duration-1000"></div>
        </div>
      ))}
    </>
  );
};

export default HeroSlideshow;
