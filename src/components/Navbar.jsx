import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenLogin, currentView, setCurrentView }) {
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click (desktop)
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAboutDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    setAboutDropdownOpen(false);
    setMobileAboutOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 sm:h-28 flex items-center justify-between">
        
        {/* Larger Logo & Brand */}
        <div className="flex items-center gap-3 sm:gap-4 cursor-pointer" onClick={() => handleNavClick('home')}>
          <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white flex items-center justify-center shadow-md border border-gray-200 p-1">
            <img 
              src="/ecn-logo.png" 
              alt="BARECKS Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h1 className="text-sm sm:text-xl md:text-2xl font-black text-gray-900 tracking-tight leading-tight">
              Barefoot Renewable Energy College
            </h1>
            <p className="text-[10px] sm:text-xs md:text-sm font-bold text-barecks-green tracking-wider uppercase">
              Osara, Kogi State <span className="text-gray-500 font-normal">(BARECKS)</span>
            </p>
          </div>
        </div>

        {/* Desktop Nav Links with Dropdown */}
        <nav className="hidden lg:flex items-center gap-6 font-semibold text-sm text-gray-700">
          <button 
            onClick={() => handleNavClick('home')} 
            className={`hover:text-barecks-green transition-colors cursor-pointer ${currentView === 'home' ? 'text-barecks-green font-bold' : ''}`}
          >
            Home
          </button>

          {/* About Us Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
              className="flex items-center gap-1 hover:text-barecks-green transition-colors cursor-pointer py-2"
            >
              About Us <ChevronDown className={`w-4 h-4 transition-transform ${aboutDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {aboutDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                <button
                  onClick={() => handleNavClick('about-history')}
                  className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                >
                  History of BARECKS
                </button>
                <button
                  onClick={() => handleNavClick('about-structure')}
                  className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                >
                  Organisational Structure
                </button>
                <button
                  onClick={() => handleNavClick('about-management')}
                  className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                >
                  The Management
                </button>
                <button
                  onClick={() => handleNavClick('about-mandate')}
                  className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                >
                  Mandate
                </button>
                <button
                  onClick={() => handleNavClick('about-energy-policy')}
                  className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                >
                  Energy Policy
                </button>
                <button
                  onClick={() => handleNavClick('about-quality-policy')}
                  className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                >
                  Quality Policy
                </button>
                <button
                  onClick={() => handleNavClick('about-hse-policy')}
                  className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                >
                  HSE Policy
                </button>
                <button
                  onClick={() => handleNavClick('about-partnership')}
                  className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                >
                  Partnership
                </button>
              </div>
            )}
          </div>

          <button 
            onClick={() => handleNavClick('impact')} 
            className={`hover:text-barecks-green transition-colors cursor-pointer ${currentView === 'impact' ? 'text-barecks-green font-bold' : ''}`}
          >
            Impact
          </button>
          <button 
            onClick={() => handleNavClick('programs')} 
            className={`hover:text-barecks-green transition-colors cursor-pointer ${currentView === 'programs' || currentView === 'curriculum' ? 'text-barecks-green font-bold' : ''}`}
          >
            Programs
          </button>
          <button 
            onClick={() => handleNavClick('news')} 
            className={`hover:text-barecks-green transition-colors cursor-pointer ${currentView === 'news' ? 'text-barecks-green font-bold' : ''}`}
          >
            News
          </button>
          <button 
            onClick={() => handleNavClick('donation')} 
            className={`hover:text-barecks-green transition-colors cursor-pointer ${currentView === 'donation' ? 'text-barecks-green font-bold' : ''}`}
          >
            Donate
          </button>
          <button 
            onClick={() => handleNavClick('contact')} 
            className={`hover:text-barecks-green transition-colors cursor-pointer ${currentView === 'contact' ? 'text-barecks-green font-bold' : ''}`}
          >
            Contact Us
          </button>
        </nav>

        {/* Right Action Portal Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenLogin}
            className="hidden sm:inline-flex px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-xl bg-barecks-green text-white font-bold text-xs sm:text-sm shadow-md hover:bg-emerald-800 transition-all cursor-pointer"
          >
            Portal Login
          </button>

          {/* Hamburger Icon for Mobile & Tablets */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile & Tablet Dropdown Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-xl py-6 px-6 max-h-[80vh] overflow-y-auto space-y-4">
          <button 
            onClick={() => handleNavClick('home')} 
            className={`block w-full text-left font-bold text-sm py-2 ${currentView === 'home' ? 'text-barecks-green' : 'text-gray-700'}`}
          >
            Home
          </button>

          {/* Mobile About Us Accordion */}
          <div>
            <button
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              className="flex items-center justify-between w-full font-bold text-sm py-2 text-gray-700"
            >
              <span>About Us</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`} />
            </button>

            {mobileAboutOpen && (
              <div className="pl-4 mt-2 space-y-2 border-l-2 border-emerald-100">
                <button onClick={() => handleNavClick('about-history')} className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green">History of BARECKS</button>
                <button onClick={() => handleNavClick('about-structure')} className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green">Organisational Structure</button>
                <button onClick={() => handleNavClick('about-management')} className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green">The Management</button>
                <button onClick={() => handleNavClick('about-mandate')} className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green">Mandate</button>
                <button onClick={() => handleNavClick('about-energy-policy')} className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green">Energy Policy</button>
                <button onClick={() => handleNavClick('about-quality-policy')} className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green">Quality Policy</button>
                <button onClick={() => handleNavClick('about-hse-policy')} className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green">HSE Policy</button>
                <button onClick={() => handleNavClick('about-partnership')} className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green">Partnership</button>
              </div>
            )}
          </div>

          <button 
            onClick={() => handleNavClick('impact')} 
            className={`block w-full text-left font-bold text-sm py-2 ${currentView === 'impact' ? 'text-barecks-green' : 'text-gray-700'}`}
          >
            Impact
          </button>
          <button 
            onClick={() => handleNavClick('programs')} 
            className={`block w-full text-left font-bold text-sm py-2 ${currentView === 'programs' || currentView === 'curriculum' ? 'text-barecks-green' : 'text-gray-700'}`}
          >
            Programs
          </button>
          <button 
            onClick={() => handleNavClick('news')} 
            className={`block w-full text-left font-bold text-sm py-2 ${currentView === 'news' ? 'text-barecks-green' : 'text-gray-700'}`}
          >
            News
          </button>
          <button 
            onClick={() => handleNavClick('donation')} 
            className={`block w-full text-left font-bold text-sm py-2 ${currentView === 'donation' ? 'text-barecks-green' : 'text-gray-700'}`}
          >
            Donate
          </button>
          <button 
            onClick={() => handleNavClick('contact')} 
            className={`block w-full text-left font-bold text-sm py-2 ${currentView === 'contact' ? 'text-barecks-green' : 'text-gray-700'}`}
          >
            Contact Us
          </button>

          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
              className="w-full py-3 rounded-xl bg-barecks-green text-white font-bold text-xs uppercase tracking-wider shadow-md text-center"
            >
              Portal Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}