import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ExternalLink } from 'lucide-react';

export default function Navbar({ onOpenLogin, currentView, setCurrentView }) {
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [newsDropdownOpen, setNewsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileNewsOpen, setMobileNewsOpen] = useState(false);
  const [showEcnNewsModal, setShowEcnNewsModal] = useState(false);

  const aboutDropdownRef = useRef(null);
  const newsDropdownRef = useRef(null);

  // Close dropdowns on outside click (desktop)
  useEffect(() => {
    function handleClickOutside(event) {
      if (aboutDropdownRef.current && !aboutDropdownRef.current.contains(event.target)) {
        setAboutDropdownOpen(false);
      }
      if (newsDropdownRef.current && !newsDropdownRef.current.contains(event.target)) {
        setNewsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock background scroll while ECN News modal is open
  useEffect(() => {
    document.body.style.overflow = showEcnNewsModal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showEcnNewsModal]);

  const handleNavClick = (view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    setAboutDropdownOpen(false);
    setNewsDropdownOpen(false);
    setMobileAboutOpen(false);
    setMobileNewsOpen(false);
  };

  const handleEcnNewsClick = () => {
    setShowEcnNewsModal(true);
    setMobileMenuOpen(false);
    setAboutDropdownOpen(false);
    setNewsDropdownOpen(false);
    setMobileAboutOpen(false);
    setMobileNewsOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 sm:h-28 flex items-center justify-between">
          
          {/* Logo & Brand - Links to ECN main website */}
          <a 
            href="https://energy.gov.ng/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 sm:gap-4 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden flex items-center justify-center shrink-0">
              <img 
                src="/ecn-logo.png" 
                alt="BARECKS Logo" 
                className="w-full h-full object-cover rounded-full"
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
          </a>

          {/* Desktop Nav Links with Dropdowns */}
          <nav className="hidden lg:flex items-center gap-6 font-semibold text-sm text-gray-700">
            <button 
              onClick={() => handleNavClick('home')} 
              className={`hover:text-barecks-green transition-colors cursor-pointer ${currentView === 'home' ? 'text-barecks-green font-bold' : ''}`}
            >
              Home
            </button>

            {/* About Us Dropdown */}
            <div className="relative" ref={aboutDropdownRef}>
              <button
                onClick={() => {
                  setAboutDropdownOpen(!aboutDropdownOpen);
                  setNewsDropdownOpen(false);
                }}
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
            
            {/* News Dropdown */}
            <div className="relative" ref={newsDropdownRef}>
              <button
                onClick={() => {
                  setNewsDropdownOpen(!newsDropdownOpen);
                  setAboutDropdownOpen(false);
                }}
                className={`flex items-center gap-1 hover:text-barecks-green transition-colors cursor-pointer py-2 ${currentView === 'barecks-news' ? 'text-barecks-green font-bold' : ''}`}
              >
                News <ChevronDown className={`w-4 h-4 transition-transform ${newsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {newsDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50">
                  <button
                    onClick={handleEcnNewsClick}
                    className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                  >
                    ECN News
                  </button>
                  <button
                    onClick={() => handleNavClick('barecks-news')}
                    className="w-full text-left px-5 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-barecks-green transition-colors cursor-pointer"
                  >
                    BARECKS News
                  </button>
                </div>
              )}
            </div>
            
            <button 
              onClick={() => handleNavClick('contact')} 
              className={`hover:text-barecks-green transition-colors cursor-pointer ${currentView === 'contact' ? 'text-barecks-green font-bold' : ''}`}
            >
              Contact Us
            </button>
          </nav>

          {/* Right Action - Mobile Menu Toggle Only */}
          <div className="flex items-center gap-3">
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
            
            {/* Mobile News Accordion */}
            <div>
              <button
                onClick={() => setMobileNewsOpen(!mobileNewsOpen)}
                className="flex items-center justify-between w-full font-bold text-sm py-2 text-gray-700"
              >
                <span>News</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileNewsOpen ? 'rotate-180' : ''}`} />
              </button>

              {mobileNewsOpen && (
                <div className="pl-4 mt-2 space-y-2 border-l-2 border-emerald-100">
                  <button
                    onClick={handleEcnNewsClick}
                    className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green"
                  >
                    ECN News
                  </button>
                  <button
                    onClick={() => handleNavClick('barecks-news')}
                    className="block w-full text-left text-xs font-semibold py-1.5 text-gray-600 hover:text-barecks-green"
                  >
                    BARECKS News
                  </button>
                </div>
              )}
            </div>
            
            <button 
              onClick={() => handleNavClick('contact')} 
              className={`block w-full text-left font-bold text-sm py-2 ${currentView === 'contact' ? 'text-barecks-green' : 'text-gray-700'}`}
            >
              Contact Us
            </button>
          </div>
        )}
      </header>

      {/* ECN News Iframe Modal */}
      {showEcnNewsModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setShowEcnNewsModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[88vh] flex flex-col overflow-hidden border border-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-emerald-950 text-white px-5 py-4 flex items-center justify-between gap-4 shrink-0">
              <div>
                <span className="text-barecks-gold text-[10px] font-bold uppercase tracking-widest block">
                  Energy Commission of Nigeria
                </span>
                <h3 className="text-sm sm:text-lg font-black">ECN News</h3>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href="https://energy.gov.ng/news.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-barecks-gold text-gray-950 font-bold rounded-lg text-xs hover:bg-yellow-400 transition-colors whitespace-nowrap"
                >
                  Visit News <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setShowEcnNewsModal(false)}
                  className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>

            {/* Scrollable Iframe */}
            <div className="flex-1 w-full bg-gray-100 overflow-hidden">
              <iframe
                src="https://energy.gov.ng/news.html"
                title="ECN News"
                className="w-full h-full border-0 overflow-y-auto"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}