import React from 'react';

export default function Programs({ onExploreCurriculum }) {
  const tracks = [
    {
      title: "Photovoltaic (PV) & Solar Thermal",
      category: "Infrastructure Lab",
      desc: "Advanced processing workshops focused on solar panel configuration, thermal capture arrays, and maintenance.",
      image: "/hero-4.jpg"
    },
    {
      title: "Battery Storage & Power Electronics",
      category: "Technical Workshop",
      desc: "In-depth practice on lithium-ion battery management systems, inverter circuitry, and micro-grid load balancing.",
      image: "/Battery.jpg"
    },
    {
      title: "Green Hydrogen Pilot Plant",
      category: "Research Facility",
      desc: "State-of-the-art co-located demonstration plant exploring green hydrogen production for zero-emission energy storage.",
      image: "/Hydrogen.jpg"
    },
    {
      title: "Mini-Grid Simulation & EV Charging",
      category: "Innovation Lab",
      desc: "Real-world simulation platforms for rural grid deployment and electric vehicle charging module engineering.",
      image: "/Mini.jpg"
    }
  ];

  return (
    <section id="programs" className="py-24 bg-gray-50 border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-barecks-green text-xs font-bold uppercase tracking-widest">World-Class Facilities</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mt-2 mb-4">
            Specialized Infrastructure & Technical Tracks
          </h2>
          <p className="text-gray-600 text-sm">
            Equipped with cutting-edge laboratories designed to accelerate Nigeria's clean energy transition and workforce readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {tracks.map((track, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group">
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <img 
                  src={track.image} 
                  alt={track.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-[10px] font-bold uppercase tracking-wider border border-emerald-800/50">
                    {track.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{track.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-6">{track.desc}</p>
                </div>
                <button 
                  onClick={onExploreCurriculum}
                  className="pt-4 border-t border-gray-100 text-xs font-bold text-barecks-green flex items-center gap-1 cursor-pointer hover:underline w-full text-left bg-transparent border-0 p-0"
                >
                  Explore Curriculum &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button 
            onClick={onExploreCurriculum}
            className="px-8 py-4 rounded-xl bg-barecks-green text-white font-bold text-sm shadow-lg hover:bg-emerald-800 transition-all cursor-pointer"
          >
            View Full Curriculum & Certificate Standards
            <br></br>
            <span className="text-xs text-gray-200 font-normal">(Enroll For Our Training Programs)</span>
          </button>
        </div>

      </div>
    </section>
  );
}