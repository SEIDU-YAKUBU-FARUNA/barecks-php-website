import React, { useState, useEffect } from 'react';

export default function Hero() {
  const images = [
    '/hero-1.jpg',
    '/hero-2.jpg',
    '/hero-3.jpg',
    '/hero-4.jpg'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-emerald-950 pt-20">
      
      {/* Background Image Slideshow Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {images.map((img, index) => (
          <img 
            key={index}
            src={img}
            alt={`BARECKS Facility Slide ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-80' : 'opacity-0'
            }`}
          />
        ))}
        {/* Uniform Emerald Tint Overlay (Removed horizontal black-to-emerald gradient) */}
        <div className="absolute inset-0 bg-emerald-950/60 z-10"></div>
      </div>

      {/* Content Layer */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-white mt-10">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-barecks-green/30 border border-barecks-green/50 backdrop-blur-md text-barecks-gold text-xs font-bold uppercase tracking-widest mb-6">
          <span className="w-2 h-2 rounded-full bg-barecks-gold animate-pulse"></span>
          Energy Commission of Nigeria Flagship Initiative
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-6">
          Africa's First Purpose-Built <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-barecks-gold">
            Renewable Energy College
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-normal mb-10">
          Empowering Nigeria through practical hands-on technical education, advanced green hydrogen research, and localized micro-grid solutions at CUSTECH Osara.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#programs" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-barecks-gold text-gray-950 font-bold shadow-lg hover:bg-amber-400 transition-all transform hover:-translate-y-0.5"
          >
            [ Explore Programs ]
          </a>
          <a 
            href="#about" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold backdrop-blur-md hover:bg-white/20 transition-all"
          >
            Learn More
          </a>
        </div>

      </div>

      {/* Quick-Stats Bar overlapping bottom */}
      <div className="absolute bottom-0 left-0 w-full bg-emerald-950/90 border-t border-emerald-800/50 backdrop-blur-md py-4 hidden md:block z-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 text-center text-white">
          <div className="border-r border-emerald-800/50">
            <span className="block text-2xl font-black text-barecks-gold">[ 1st in Africa ]</span>``
            <span className="text-xs text-gray-300 uppercase tracking-wider font-medium">Purpose-Built Energy College</span>
          </div>
          <div className="border-r border-emerald-800/50">
            <span className="block text-2xl font-black text-barecks-gold">[ 50+ Pilot Trainees ]</span>
            <span className="text-xs text-gray-300 uppercase tracking-wider font-medium">Active National Inductees </span>
          </div>
          <div>
            <span className="block text-2xl font-black text-barecks-gold">[ 4 Energy Paths ]</span>
            <span className="text-xs text-gray-300 uppercase tracking-wider font-medium">Specialized Technical Tracks</span>
          </div>
        </div>
      </div>

    </section>
  );
}