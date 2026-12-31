import React from 'react';

export default function LeadershipSection({ setCurrentView }) {
  const leaders = [
    {
      key: 'minister',
      name: 'DR. KINGSLEY TOCHUKWU UDEH (SAN)',
      roleLine1: 'MINISTER OF INNOVATION, SCIENCE AND TECHNOLOGY',
      roleLine2: 'FEDERAL REPUBLIC OF NIGERIA',
      image: '/minister.jpg', // Update to match your exact filename in /public
      imageClass: 'h-80 sm:h-[26rem]',
    },
    {
      key: 'dg',
      name: 'DR. MUSTAPHA ABDULLAHI',
      roleLine1: 'DIRECTOR GENERAL / CHIEF EXECUTIVE OFFICER,',
      roleLine2: 'FNSE, CENG, MIMECHE — ENERGY COMMISSION OF NIGERIA',
      image: '/DG ECN.jpg',
      imageClass: 'h-72 sm:h-[23.5rem]',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center space-y-10">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-emerald-950 uppercase tracking-wide leading-tight">
          Institutional Leadership and
          <span className="block">Oversight</span>
        </h2>

        {/* Cards Grid: Minister slightly larger (1.15fr vs 1fr) */}
        <div className="grid grid-cols-1 sm:grid-cols-[1.15fr_1fr] gap-6 sm:gap-8 max-w-4xl mx-auto items-end">
          {leaders.map((leader) => (
            <div
              key={leader.key}
              className="bg-white rounded-3xl p-3 border-2 border-emerald-200 shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between gap-2.5 h-full"
            >
              {/* Portrait */}
              <div className={`w-full ${leader.imageClass} rounded-2xl overflow-hidden bg-gray-100`}>
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Bottom Labels */}
              <div className="space-y-2">
                <div className="bg-barecks-green text-white font-black text-[11px] sm:text-xs uppercase tracking-wide py-2.5 px-3 rounded-xl">
                  {leader.name}
                </div>

                <div className="bg-emerald-950 text-emerald-50 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide py-2.5 px-3 rounded-xl leading-snug flex flex-col justify-center min-h-[54px]">
                  <span>{leader.roleLine1}</span>
                  <span className="text-barecks-gold mt-0.5">{leader.roleLine2}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button -> Management Page */}
        <div className="pt-2">
          <button
            onClick={() => {
              setCurrentView('about-management');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full border-2 border-barecks-green text-barecks-green hover:bg-barecks-green hover:text-white font-extrabold text-[11px] sm:text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm"
          >
            Meet the BARECKS Management Team <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}