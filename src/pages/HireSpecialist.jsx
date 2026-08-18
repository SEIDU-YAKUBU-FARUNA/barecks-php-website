import React from 'react';
import { motion } from 'framer-motion';

export default function HireSpecialist() {
  return (
    <div className="pt-36 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        {/* --- TOP HERO SECTION --- */}
        <div className="relative rounded-3xl overflow-hidden bg-gray-900 shadow-2xl">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img 
            src="/hire traineed installer.jpg" 
            alt="Solar Energy Experts" 
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 md:px-16 text-white">
            <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest mb-2">Hire a Specialist</span>
            <h1 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">Hire Certified Solar Energy <br /><span className="text-barecks-gold">Experts Today</span></h1>
            <p className="text-sm md:text-base text-gray-300 max-w-2xl">
              Find qualified solar technicians and engineers trained by the Energy Commission of Nigeria (ECN) and BARECKS to meet your energy needs.
            </p>
          </div>
        </div>

        {/* --- SECTION 1: FIND THE BEST TALENT (Image Left, Text Right) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-3 bg-barecks-green rounded-2xl transform rotate-3 z-0"></div>
            <img 
              src="/impact1.jpg" 
              alt="Solar Technician" 
              className="relative z-10 rounded-2xl shadow-xl w-full h-80 object-cover"
            />
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h2 className="text-2xl md:text-4xl font-black text-emerald-800 tracking-tight">
              Find the Best Talent for Your Renewable Energy Projects
            </h2>

            <div className="space-y-4">
              {/* Item 1 */}
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-800 border border-gray-200 flex items-center justify-center font-bold text-xs shrink-0 mt-1">1</div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Solar Technicians</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">Certified to install, maintain, and repair solar energy systems for residential, commercial, and industrial use.</p>
                </div>
              </div>
              {/* Item 2 */}
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-800 border border-gray-200 flex items-center justify-center font-bold text-xs shrink-0 mt-1">2</div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Solar Engineers</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">Skilled in designing and implementing solar energy systems, from small-scale projects to large industrial installations.</p>
                </div>
              </div>
              {/* Item 3 */}
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-800 border border-gray-200 flex items-center justify-center font-bold text-xs shrink-0 mt-1">3</div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Energy Efficiency Experts</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">Professionals dedicated to improving energy consumption through efficiency audits and tailored solutions.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* --- SECTION 2: WHY HIRE (Text Left, Image Right) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-gray-50 p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 order-2 lg:order-1"
          >
            <h2 className="text-2xl md:text-4xl font-black text-emerald-800 tracking-tight">
              Why hire a <span className="text-gray-900">BARECKS</span>-Trained Technician?
            </h2>

            <div className="space-y-4">
              {/* Item 1 */}
              <div className="flex gap-4">
                <span className="text-barecks-green font-bold text-lg shrink-0 mt-1">1</span>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Skilled and certified</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">Our technicians are rigorously trained in solar PV design, installation, and maintenance.</p>
                </div>
              </div>
              {/* Item 2 */}
              <div className="flex gap-4">
                <span className="text-barecks-green font-bold text-lg shrink-0 mt-1">2</span>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Job ready</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">Our mentorship program ensures our graduates are equipped to excel in the workplace.</p>
                </div>
              </div>
              {/* Item 3 */}
              <div className="flex gap-4">
                <span className="text-barecks-green font-bold text-lg shrink-0 mt-1">3</span>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Entrepreneurial Spirit</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">Many of our alumni have successfully launched their own solar businesses.</p>
                </div>
              </div>
              {/* Item 4 */}
              <div className="flex gap-4">
                <span className="text-barecks-green font-bold text-lg shrink-0 mt-1">4</span>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Proven Track Record</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">Our graduates have been hired by leading solar companies and contributed to numerous successful projects.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-1 lg:order-2"
          >
            <div className="absolute -inset-3 bg-barecks-green rounded-2xl transform -rotate-3 z-0"></div>
            <img 
              src="/impact3.jpg" 
              alt="BARECKS Trainees" 
              className="relative z-10 rounded-2xl shadow-xl w-full h-80 object-cover"
            />
          </motion.div>
        </div>

        {/* --- SECTION 3: HIRE FOR (Light Green Background) --- */}
        <div className="bg-emerald-50/80 p-8 md:p-12 rounded-3xl border border-emerald-100">
          <h3 className="text-sm font-bold text-gray-900 mb-6">Hire Our Technicians for:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            
            <div className="flex items-center gap-4 border-b border-emerald-200 pb-4">
              <span className="text-4xl font-black text-emerald-300/60 w-10">01</span>
              <span className="font-bold text-emerald-900 text-sm">Full-time Employments</span>
            </div>
            
            <div className="flex items-center gap-4 border-b border-emerald-200 pb-4">
              <span className="text-4xl font-black text-emerald-300/60 w-10">02</span>
              <span className="font-bold text-emerald-900 text-sm">Internships</span>
            </div>
            
            <div className="flex items-center gap-4 border-b border-emerald-200 pb-4">
              <span className="text-4xl font-black text-emerald-300/60 w-10">03</span>
              <span className="font-bold text-emerald-900 text-sm">Short-term Projects</span>
            </div>
            
            <div className="flex items-center gap-4 border-b border-emerald-200 pb-4">
              <span className="text-4xl font-black text-emerald-300/60 w-10">04</span>
              <span className="font-bold text-emerald-900 text-sm">One-off Projects</span>
            </div>

            <div className="flex items-center gap-4 sm:col-span-2 pt-2">
              <span className="text-4xl font-black text-emerald-300/60 w-10">05</span>
              <span className="font-bold text-emerald-900 text-sm">Long-term Projects</span>
            </div>

          </div>
        </div>

        {/* --- SECTION 4: ENGINEERING GRADUATES --- */}
        <div className="space-y-6">
          <h3 className="text-xl md:text-2xl font-black text-gray-900 text-center">Are You a Recent Engineering Graduate?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Box */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
              <h4 className="font-bold text-gray-900 text-sm">With Solar Installation Qualification</h4>
              <p className="text-xs text-gray-600 leading-relaxed">Send your CV to <strong className="text-barecks-green">dg@energy.gov.ng</strong> to be considered for job opportunities.</p>
            </div>

            {/* Right Box */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
              <h4 className="font-bold text-gray-900 text-sm">Without Solar Installation Qualification</h4>
              <p className="text-xs text-gray-600 leading-relaxed">Apply for a scholarship to our residential solar training program. Send your CV to <strong className="text-barecks-green">dg@energy.gov.ng</strong> indicating your interest in training.</p>
            </div>

          </div>
        </div>

        {/* --- SECTION 5: FOOTER CTA --- */}
        <div className="bg-emerald-50 rounded-3xl p-8 md:p-12 text-center space-y-6 border border-emerald-100">
          <div>
            <span className="text-barecks-green text-xs font-bold uppercase tracking-widest">Let's Power Africa Together</span>
            <h2 className="text-2xl md:text-4xl font-black text-gray-900 mt-1">Contact us today</h2>
          </div>
          <p className="text-xs text-gray-600 max-w-md mx-auto">To hire a skilled expert, or for more information about our training programs, contact us.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+2348051128884" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 text-white font-bold text-sm shadow-md hover:bg-gray-800 transition-all">
               📞 +234 805 1128 884
            </a>
            <a href="mailto:dg@energy.gov.ng" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-barecks-green text-white font-bold text-sm shadow-md hover:bg-emerald-800 transition-all">
               ✉️ dg@energy.gov.ng
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}