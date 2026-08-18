import React from 'react';
import { motion } from 'framer-motion';

export default function PartnersSection() {
  // We duplicate the partners array so the slider loops seamlessly
  const partners = [
    { name: "Energy Commission of Nigeria", logo: "/ecn-logo2.png", role: "Apex Supervisory Body" },
    { name: "CUSTECH, Osara", logo: "/custech.jpg", role: "Host Institution & Collaborator" },
    // Duplicated to create the infinite loop effect
    { name: "Energy Commission of Nigeria", logo: "/ecn-logo2.png", role: "Apex Supervisory Body" },
    { name: "CUSTECH, Osara", logo: "/custech.jpg", role: "Host Institution & Collaborator" }
  ];

  return (
    <section className="py-20 bg-white overflow-hidden relative">
      {/* Fading mask effect on the left and right edges */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-0">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-black text-emerald-800 tracking-tight mb-4">
            Partner with us
          </h2>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed">
            Collaborate with BARECKS to help expand Nigeria's renewable energy sector. Whether you are a corporate sponsor, NGO, or solar company, join us in training the workforce of the future.
          </p>
        </motion.div>

        {/* Infinite Carousel Container */}
        <div className="w-full overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 20 // Adjust speed here (Higher = Slower)
            }}
            className="flex gap-8 md:gap-16 w-max"
          >
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="flex flex-col items-center justify-center group w-64 md:w-72 shrink-0 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="w-28 h-28 md:w-32 md:h-32 p-2 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%236b7280" stroke-width="1"%3E%3Crect x="3" y="3" width="18" height="18" rx="4"/%3E%3Ctext x="12" y="16" text-anchor="middle" font-size="6" fill="%236b7280" font-family="sans-serif"%3ELogo%3C/text%3E%3C/svg%3E`;
                    }}
                  />
                </div>
                <h4 className="font-bold text-gray-900 text-sm text-center">{partner.name}</h4>
                <p className="text-[10px] text-gray-500 text-center mt-1">{partner.role}</p>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}