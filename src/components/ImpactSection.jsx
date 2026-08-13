// components/ImpactSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, Users, Globe } from 'lucide-react';

export default function ImpactSection() {
  // Animation variants for the cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // 0.15s delay between each card appearing
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section - Animated Slide Down */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-barecks-green text-xs font-bold uppercase tracking-widest">Foundational Milestones</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mt-2 mb-4">
            Historic Impact & National Significance
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Officially commissioned by President Bola Ahmed Tinubu (represented by Vice President Kashim Shettima), BARECKS represents the foundational milestone of launching Africa's first purpose-built clean energy workforce hub.
          </p>
        </motion.div>

        {/* Cards Grid - Animated Staggered Slide Up */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          
          {/* Card 1 */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: "0px 15px 30px rgba(0,0,0,0.08)" }}
            className="bg-emerald-50/50 p-8 rounded-3xl border border-emerald-100 space-y-4 transition-all duration-300"
          >
            <div className="w-full h-56 rounded-2xl overflow-hidden bg-emerald-200/50 mb-2 flex-shrink-0">
              <img 
                src="/impact1.jpg" 
                alt="Solar panel installation training - Inaugural 50-Trainee Cohort" 
                className="w-full h-full object-cover object-center"
                onError={(e) => { 
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400"%3E%3Crect width="800" height="400" fill="%23d1fae5"/%3E%3Ctext x="400" y="200" text-anchor="middle" font-size="24" fill="%23065f46" font-family="sans-serif"%3EImpact Image 1%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>
            <div className="w-12 h-12 bg-barecks-green text-white rounded-2xl flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-gray-900">1. Launch of the Inaugural 50-Trainee Cohort</h3>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              <strong>Active Onboarding:</strong> The college has officially admitted and inducted its first batch of 50 specialized trainees.
            </p>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              <strong>Targeted Modules:</strong> These initial students are undergoing intensive practical field training across 4 core areas: Solar PV Theory/Installation, Solar Thermal Plant Configuration, Clean Energy Entrepreneurship, and Professional Safety Ethics.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: "0px 15px 30px rgba(0,0,0,0.08)" }}
            className="bg-emerald-50/50 p-8 rounded-3xl border border-emerald-100 space-y-4 transition-all duration-300"
          >
            <div className="w-full h-56 rounded-2xl overflow-hidden bg-emerald-200/50 mb-2 flex-shrink-0">
              <img 
                src="/impact2.jpg" 
                alt="Green hydrogen pilot plant deployment" 
                className="w-full h-full object-cover object-center"
                onError={(e) => { 
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400"%3E%3Crect width="800" height="400" fill="%23d1fae5"/%3E%3Ctext x="400" y="200" text-anchor="middle" font-size="24" fill="%23065f46" font-family="sans-serif"%3EImpact Image 2%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>
            <div className="w-12 h-12 bg-barecks-green text-white rounded-2xl flex items-center justify-center font-bold">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-gray-900">2. Deployment of the Green Hydrogen Pilot Plant</h3>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              <strong>Cutting-Edge Infrastructure:</strong> BARECKS successfully launched an operational Green Hydrogen Research and Demonstration Pilot Plant on-site.
            </p>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              <strong>National Significance:</strong> This makes the Osara facility the central pioneering grounds in West Africa for practical, high-precision testing and manufacturing of clean hydrogen fuel alternatives.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: "0px 15px 30px rgba(0,0,0,0.08)" }}
            className="bg-emerald-50/50 p-8 rounded-3xl border border-emerald-100 space-y-4 transition-all duration-300"
          >
            <div className="w-full h-56 rounded-2xl overflow-hidden bg-emerald-200/50 mb-2 flex-shrink-0">
              <img 
                src="/impact3.jpg" 
                alt="Rural community empowerment and inclusion" 
                className="w-full h-full object-cover object-center"
                onError={(e) => { 
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400"%3E%3Crect width="800" height="400" fill="%23d1fae5"/%3E%3Ctext x="400" y="200" text-anchor="middle" font-size="24" fill="%23065f46" font-family="sans-serif"%3EImpact Image 3%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>
            <div className="w-12 h-12 bg-barecks-green text-white rounded-2xl flex items-center justify-center font-bold">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-gray-900">3. Inclusion of Underserved and Rural Communities</h3>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              <strong>Democratizing Education:</strong> True to India's "Barefoot Model", the facility has successfully broken down standard academic barriers in Kogi State.
            </p>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              <strong>Empowerment Focus:</strong> It has created an inclusive framework where unlettered grandmothers, rural farmers, and vulnerable youth learn alongside university researchers to assemble and maintain community solar grids.
            </p>
          </motion.div>

          {/* Card 4 */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8, boxShadow: "0px 15px 30px rgba(0,0,0,0.08)" }}
            className="bg-emerald-50/50 p-8 rounded-3xl border border-emerald-100 space-y-4 transition-all duration-300"
          >
            <div className="w-full h-56 rounded-2xl overflow-hidden bg-emerald-200/50 mb-2 flex-shrink-0">
              <img 
                src="/impact4.jpg" 
                alt="Macro-economic policy shift and global recognition" 
                className="w-full h-full object-cover object-center"
                onError={(e) => { 
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400"%3E%3Crect width="800" height="400" fill="%23d1fae5"/%3E%3Ctext x="400" y="200" text-anchor="middle" font-size="24" fill="%23065f46" font-family="sans-serif"%3EImpact Image 4%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>
            <div className="w-12 h-12 bg-barecks-green text-white rounded-2xl flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black text-gray-900">4. Macro-Economic & Policy Shift</h3>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              <strong>Megawatts to Jobs:</strong> For years, Nigeria struggled with turning its vast solar wealth into physical electricity. BARECKS has fundamentally shifted federal energy policy from just building hardware to actively building human capital.
            </p>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
              <strong>Global Recognition:</strong> The proficiency certificates are globally standardized, putting Kogi State on the map to provide a clean-energy workforce recognized across Africa and Europe.
            </p>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}