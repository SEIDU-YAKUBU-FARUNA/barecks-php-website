import React from 'react';
import { motion } from 'framer-motion';

export default function About({ setCurrentView }) {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Visual / Institutional Framing - ANIMATED SLIDE LEFT */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-barecks-green to-barecks-gold rounded-3xl opacity-25 blur-lg"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-900 border border-gray-100">
            <img 
              src="/barecks-building.jpeg" 
              alt="BARECKS and Energy Commission of Nigeria Facility, Osara" 
              className="w-full h-[400px] object-cover opacity-90"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent p-6 text-white">
              <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Flagship Institution</span>
              <h3 className="text-xl font-bold">Barefoot Renewable Energy College (BARECKS)</h3>
              <p className="text-xs text-gray-300 mt-1">Osara, Kogi State, Nigeria</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Narrative Breakdown - ANIMATED SLIDE RIGHT */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 text-barecks-green text-xs font-bold uppercase tracking-wider mb-4">
            Core Philosophy & Model
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight mb-6">
            Bridging Rural Potential with University-Backed Research
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Inspired by India’s globally acclaimed Barefoot College International, BARECKS is meticulously structured to democratize clean energy skills. Commissioned by President Bola Ahmed Tinubu (represented by VP Kashim Shettima) and driven by ECN Director-General Dr. Mustapha Abdullahi, the institution trains individuals irrespective of traditional educational prerequisites.
          </p>
          
          {/* Existing 2 Cards - ANIMATED STAGGERED */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.05)" }}
              className="p-4 rounded-xl bg-gray-50 border border-gray-100 cursor-default transition-all"
            >
              <h4 className="font-bold text-gray-900 mb-1">Inclusivity Goal</h4>
              <p className="text-xs text-gray-600">Empowering rural, underserved populations to return home and build micro-grids.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.05)" }}
              className="p-4 rounded-xl bg-gray-50 border border-gray-100 cursor-default transition-all"
            >
              <h4 className="font-bold text-gray-900 mb-1">Practical Mastery</h4>
              <p className="text-xs text-gray-600">Focusing 80% on hands-on field installations and 20% on theoretical engineering.</p>
            </motion.div>
          </div>

          {/* NEW 3rd Card pointing to History - ANIMATED STAGGERED */}
          <motion.button 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ scale: 1.02, boxShadow: "0px 10px 20px rgba(0,0,0,0.05)" }}
            onClick={() => setCurrentView('about-history')}
            className="w-full sm:w-auto p-4 rounded-xl bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 hover:border-emerald-300 transition-all cursor-pointer text-left group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-barecks-green mb-1 group-hover:underline">Learn Our History &raquo;</h4>
                <p className="text-xs text-gray-600">Discover the 24-month journey of bringing the "Barefoot Model" to Nigeria's rural heartland.</p>
              </div>
              <span className="text-barecks-green text-lg opacity-50 group-hover:opacity-100 transition-opacity">→</span>
            </div>
          </motion.button>

        </motion.div>

      </div>
    </section>
  );
}