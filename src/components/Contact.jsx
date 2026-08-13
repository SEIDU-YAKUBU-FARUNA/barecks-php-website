import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 text-barecks-green text-xs font-bold uppercase tracking-wider mb-4">
            Get In Touch Now
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-4">
            Connect with BARECKS for Technical Admissions & Partnerships
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            Have inquiries regarding technical admissions, micro-grid installations, or partnerships? Reach out to our campus office.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden p-8 md:p-12">
          
          {/* Left Column: Visual Framing */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg h-[350px] bg-gray-900 border border-gray-100">
            <img 
              src="/bareckslocation.jpg" 
              alt="BARECKS Campus Facility" 
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent flex flex-col justify-end p-6 text-white">
              <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Flagship Center</span>
              <h3 className="text-xl font-bold">CUSTECH Osara Campus</h3>
              <p className="text-xs text-gray-300 mt-1">Kogi State, Nigeria</p>
            </div>
          </div>

          {/* Right Column: Contact Details */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-gray-900">Official Contact Channels</h3>
            
            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-barecks-green flex items-center justify-center shrink-0 font-bold">
                  📞
                </div>
                <div>
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Phone Support</span>
                  <span className="text-sm font-bold text-gray-900">+234 805 1128 884</span>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-barecks-green flex items-center justify-center shrink-0 font-bold">
                  ✉️
                </div>
                <div>
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</span>
                  <span className="text-sm font-bold text-gray-900">dg@energy.gov.ng</span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-barecks-green flex items-center justify-center shrink-0 font-bold">
                  📍
                </div>
                <div>
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Visit Us</span>
                  <span className="text-sm font-bold text-gray-900">Confluence University of Science and Technology (CUSTECH), Osara, Kogi State</span>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-950 text-white">
                <div className="w-10 h-10 rounded-lg bg-barecks-gold text-gray-950 flex items-center justify-center shrink-0 font-bold">
                  ⏰
                </div>
                <div>
                  <span className="block text-xs font-bold text-emerald-300 uppercase tracking-wider">Working Hours</span>
                  <span className="text-sm font-bold text-white">Mon – Fri: 8:00 AM – 4:00 PM</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}