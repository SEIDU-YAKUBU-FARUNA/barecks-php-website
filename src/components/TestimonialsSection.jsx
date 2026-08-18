import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

// ✅ Accept setCurrentView as a prop
export default function TestimonialsSection({ setCurrentView }) {
  // Updated testimonials array with 9 entries based on your text file
  const allTestimonials = [
    {
      text: "If there is another word above Excellent, Superb and so on I can use to qualify the service rendered by RETTI, I would have used it. In terms of respect, they are the best.",
      name: "Ridwan Popoola",
      role: "CEO, Popson Solar",
      image: "/impact1.jpg"
    },
    {
      text: "It's been an amazing experience at RETTI. I went for the training as a novice in renewable energy but now I can confidently design and install a solar system. The instructors are highly knowledgeable and passionate.",
      name: "Christopher Ifeanyi",
      role: "CEO & Solar Installer, OMD Integrated Services",
      image: "/impact2.jpg"
    },
    {
      text: "My experience at RETTI has been a very enlightening experience. I would've never believed I could become an expert in Solar photovoltaic installation and design in such a short amount of time. The training has been very practical and efficient.",
      name: "Osaze Erekhomole",
      role: "Engineering Student at UNIBEN",
      image: "/impact3.jpg"
    },
    {
      text: "I recently had the pleasure of learning Solar PV Design Systems at RETTI, and it was an incredible experience! The facilitator was top-notch, delivering expert knowledge and guidance throughout the program.",
      name: "Elizabeth Olaitan Ogunshina",
      role: "CEO, LIGO Energy",
      image: "/impact4.jpg"
    },
    {
      text: "RETTI is by all standards (in and out of Nigeria) one of the best educational institutions you could affiliate yourself with. I am very grateful for this opportunity and will be recommending it to anyone.",
      name: "Osaze Erekhomole",
      role: "Engineering Student at UNIBEN",
      image: "/impact1.jpg"
    },
    {
      text: "The comprehensive curriculum not only covers the technical aspects of solar energy but also emphasizes practical, hands-on learning. The real-world applications provided a clear understanding of solar technology.",
      name: "Christopher Ifeanyi",
      role: "CEO & Solar Installer, OMD Integrated Services",
      image: "/impact2.jpg"
    },
    {
      text: "In terms of knowledge they impacted in me and my colleagues both soft skills and hard skills, they are the best. In terms of their trainers, they are the best. Practical aspects, you can't get it better anywhere else.",
      name: "Ridwan Popoola",
      role: "CEO, Popson Solar",
      image: "/impact3.jpg"
    },
    {
      text: "The amount of valuable information and skills imparted was impressive, and I feel confident in my abilities to apply them in real-world scenarios. I highly recommend this training to anyone.",
      name: "Elizabeth Olaitan Ogunshina",
      role: "CEO, LIGO Energy",
      image: "/impact4.jpg"
    },
    {
      text: "The support for the female students here was really beautiful to see. RETTI is one of the best educational institutions you could affiliate yourself with. The potential of Solar Energy is incredible.",
      name: "Osaze Erekhomole",
      role: "Engineering Student at UNIBEN",
      image: "/impact1.jpg"
    }
  ];

  // Sliding Carousel Logic
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerSlide = 2; 

  // Auto-play logic
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    const maxIndex = allTestimonials.length - itemsPerSlide;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    const maxIndex = allTestimonials.length - itemsPerSlide;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const totalDots = Math.ceil(allTestimonials.length / itemsPerSlide);
  const activeDot = Math.ceil((currentIndex + 1) / itemsPerSlide) - 1;

  const visibleTestimonials = allTestimonials.slice(currentIndex, currentIndex + itemsPerSlide);

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-black text-emerald-800 tracking-tight mb-4">
            What Our Graduates Are Saying
          </h2>
        </motion.div>

        {/* Testimonials Carousel Container */}
        <div className="relative px-4 md:px-12 mb-8">
          
          {/* Previous Button */}
          <button 
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-barecks-green hover:bg-gray-50 transition-colors border border-gray-100 hidden md:flex"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>

          {/* Next Button */}
          <button 
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-barecks-green hover:bg-gray-50 transition-colors border border-gray-100 hidden md:flex"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>

          {/* Sliding Content */}
          <motion.div 
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {visibleTestimonials.map((item, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col h-full transition-all"
              >
                <div className="flex-1">
                  <div className="text-barecks-gold text-4xl mb-2 font-serif">"</div>
                  <p className="text-sm text-gray-600 leading-relaxed italic mb-6">
                    {item.text}
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover bg-gray-200 border-2 border-barecks-green"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                    <p className="text-[10px] text-barecks-green font-medium">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Dots Pagination */}
          <div className="flex justify-center mt-8 gap-2">
            {Array.from({ length: totalDots }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx * itemsPerSlide)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  idx === activeDot ? 'bg-barecks-green' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* See More / Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-sm text-gray-600 mb-6 max-w-2xl mx-auto">
            The results and testimonies we produce are a proof of our quality hard work and commitment.
          </p>
          <button 
            className="px-8 py-3 bg-barecks-green text-white font-bold rounded-xl text-sm shadow-md hover:bg-emerald-800 transition-all cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            See More Reviews
          </button>
        </motion.div>

        {/* --- BANNER SECTION WITH BUTTON --- */}
        <div className="relative mt-20 rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
          <div className="absolute inset-0 bg-emerald-950/75 z-10"></div>
          <img 
            src="/hire traineed installer.jpg" 
            alt="BARECKS Skilled Workers" 
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 text-white">
            <h2 className="text-2xl md:text-4xl font-black mb-3 tracking-tight">
              Need Solar Skilled Workers <br />
              <span className="text-barecks-gold">Installers and Technicians ?</span>
            </h2>
            <p className="text-sm md:text-base text-gray-200 max-w-3xl mb-6">
              BARECKS provides highly trained and certified solar energy specialists for hire. Our pool of professionals includes installation technicians, solar panel engineers, and energy consultants ready to help you scale your projects.
            </p>
            
            {/* ✅ Updated button to directly call setCurrentView instantly */}
            <button 
              onClick={() => setCurrentView('hire-specialist')}
              className="group relative px-8 py-3 bg-barecks-gold text-gray-950 font-bold rounded-xl text-sm shadow-md hover:bg-barecks-green hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Hire Trained Installers</span>
              
              <span className="overflow-hidden w-0 group-hover:w-6 transition-all duration-300 ease-in-out flex items-center justify-end">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
            
          </div>
        </div>

      </div>
    </section>
  );
}