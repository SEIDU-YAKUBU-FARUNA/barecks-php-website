import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ✅ Added setCurrentView so the buttons can trigger navigation
export default function Hero({ setCurrentView }) {
  // Array of background images from your public folder
  const images = [
    "/hero-1.jpg",
    "/hero-2.jpg",
    "/hero-3.jpg",
    "/hero-4.jpg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatically cycle through images every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-emerald-950 pt-20">
      
      {/* Background Image Layer with Crossfade Animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt="BARECKS Hero Background"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Stronger Emerald Tint Overlay to ensure text is perfectly readable */}
        <div className="absolute inset-0 bg-emerald-950/70 z-10"></div>
      </div>

      {/* Content Layer */}
      <div className="relative z-25 max-w-6xl mx-auto px-6 text-center text-white mt-10">
        
        {/* Top Badge - Made massive and wider than the H1 text block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-barecks-green/40 border border-barecks-green/60 backdrop-blur-md text-barecks-gold text-sm sm:text-lg md:text-xl font-black uppercase tracking-wider mb-8 max-w-full shadow-2xl"
        >
          <span className="w-3 h-3 rounded-full bg-barecks-gold animate-pulse shrink-0"></span>
          <span className="whitespace-normal sm:whitespace-nowrap">Energy Commission of Nigeria Flagship Initiative</span>
        </motion.div>

        {/* Main Headline - Animates Slide Up */}
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6"
        >
          Africa's First Purpose-Built <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-barecks-gold">
            Renewable Energy College
          </span>
        </motion.h1>

        {/* Subtitle - Animates Slide Up (slightly delayed) */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto font-normal mb-10"
        >
          Empowering Nigeria through practical hands-on technical education, advanced green hydrogen research, and localized micro-grid solutions at CUSTECH Osara.
        </motion.p>

        {/* CTA Buttons - Animates Slide Up (further delayed) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#programs" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-barecks-gold text-gray-950 font-bold shadow-lg hover:bg-amber-400 transition-all transform hover:-translate-y-0.5"
          >
            Explore Programs 
          </a>
          <button
            type="button"
            onClick={() => {
              if (setCurrentView) {
                setCurrentView('student-portal');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
          >
            Student Portal
          </button>
        </motion.div>

      </div>

      {/* Quick-Stats Bar overlapping bottom - Staggered Slide Up */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-0 left-0 w-full bg-emerald-950/90 border-t border-emerald-800/50 backdrop-blur-md py-4 hidden md:block z-20"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 text-center text-white">
          <motion.div 
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
            className="border-r border-emerald-800/50 py-2 transition-colors cursor-default rounded-lg"
          >
            <span className="block text-2xl font-black text-barecks-gold"> 1st in Africa </span>
            <span className="text-xs text-gray-300 uppercase tracking-wider font-medium">Purpose-Built Energy College</span>
          </motion.div>
          
          {/* ✅ UPDATED MIDDLE STAT TO "HIRE TRAINED INSTALLERS" AND MADE IT A CLICKABLE BUTTON */}
          <motion.button 
            onClick={() => setCurrentView('hire-specialist')}
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
            className="border-r border-emerald-800/50 py-2 transition-colors cursor-pointer rounded-lg w-full"
          >
            <span className="block text-2xl font-black text-barecks-gold"> Hire Trained Installers </span>
            <span className="text-xs text-gray-300 uppercase tracking-wider font-medium">Skilled Solar & Energy Experts</span>
          </motion.button>

          <motion.div 
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
            className="py-2 transition-colors cursor-default rounded-lg"
          >
            <span className="block text-2xl font-black text-barecks-gold"> 4 Energy Paths </span>
            <span className="text-xs text-gray-300 uppercase tracking-wider font-medium">Specialized Technical Tracks</span>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
}