// App.jsx
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import VideoSection from './components/VideoSection'; // ADDED THIS IMPORT
import Programs from './components/Programs';
import NewsGrid from './components/NewsGrid';
import Contact from './components/Contact';
import AIChatWidget from './components/AIChatWidget';
import Admin from './pages/Admin';
import ImpactSection from './components/ImpactSection';
import Donation from './components/Donation';

export default function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [currentView, setCurrentView] = useState('home');

  // UPDATED: Use Environment Variable for Backend URL
  // Falls back to localhost if running locally without a .env file
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');

    fetch(`${API_BASE_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    .then(async res => {
      const data = await res.json();
      if (res.ok) {
        setIsAdminLoggedIn(true);
        setShowLoginModal(false);
      } else {
        setLoginError(data.error || 'Invalid credentials');
      }
    })
    .catch(() => {
      setLoginError('Failed to connect to backend server.');
    });
  };

  if (isAdminLoggedIn) {
    return (
      <Admin 
        onLogout={() => setIsAdminLoggedIn(false)} 
        onArticleChanged={() => setRefreshKey(prev => prev + 1)}
      />
    );
  }

  const renderPageView = () => {
    switch (currentView) {
      // About Us Dropdown Pages
      case 'about-history':
        return (
          <div className="pt-36 pb-20 max-w-5xl mx-auto px-6 space-y-16">
            {/* Header */}
            <div className="bg-emerald-900 text-white p-10 rounded-3xl shadow-lg text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
              <div className="relative z-10">
                <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Our Origin Story</span>
                <h1 className="text-3xl md:text-5xl font-black mt-2 mb-4">History of BARECKS</h1>
                <p className="text-sm md:text-base text-emerald-100 max-w-3xl mx-auto leading-relaxed">
                  From a bold vision in 2024 to Africa's first purpose-built barefoot renewable energy college. 
                  Discover the rapid 24-month journey of bringing the "Barefoot Model" to Nigeria's rural heartland.
                </p>
              </div>
            </div>

            {/* Hero Image */}
            <div className="w-full rounded-3xl overflow-hidden shadow-xl border border-gray-200 relative">
              <img 
                src="/hero-3 - Copy.jpg" 
                alt="BARECKS History Hero" 
                className="w-full h-64 md:h-96 object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-gray-950 via-gray-950/70 to-transparent p-6 text-center">
                <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest block mb-1">Africa's First Purpose-Built Facility</span>
                <h2 className="text-xl md:text-2xl font-bold text-white">Barefoot Renewable Energy College (BARECKS), Osara</h2>
              </div>
            </div>

            {/* Vision Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="order-2 md:order-1 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 text-barecks-green text-xs font-bold uppercase tracking-wider">
                  Day One (2024)
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-gray-900">The Vision & Inception</h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  The concept for BARECKS emerged as a key strategy of the Federal Government of Nigeria to bridge the country's severe shortage of skilled technical manpower required for the global clean energy transition. 
                  The project was conceived, driven, and executed by the <strong>Energy Commission of Nigeria (ECN)</strong> under the strategic leadership of its Director-General and CEO, Dr. Mustapha Abdullahi.
                </p>
                <div className="bg-gray-50 p-4 rounded-xl border-l-4 border-barecks-gold">
                  <p className="text-xs text-gray-700 italic">
                    <strong>Inspiration:</strong> Explicitly modeled after India's globally renowned Barefoot College, which proved that impoverished, illiterate rural citizens could be trained into highly capable solar engineers without formal university degrees.
                  </p>
                </div>
                <p className="text-xs text-gray-600">
                  <strong>Mandate:</strong> A hybrid system designed to convert Nigeria's massive natural endowments—sunlight, wind, and water—directly into green jobs for everyday citizens and scholars alike.
                </p>
              </div>
              <div className="order-1 md:order-2">
                <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                  <img 
                    src="/TINUBU.jpg" 
                    alt="Solar Panels and Renewable Energy Vision" 
                    className="w-full h-80 object-cover"
                  />
                  <div className="p-4 bg-gray-50 text-center border-t border-gray-200">
                    <span className="text-xs text-gray-500 font-semibold">Bridging rural potential with clean energy technology</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Groundbreaking & Construction Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="order-2 md:order-2 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 text-barecks-green text-xs font-bold uppercase tracking-wider">
                  August 2024 – August 2026
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-gray-900">Groundbreaking & Construction</h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  The official groundbreaking and foundation-laying ceremony took place on <strong>August 10, 2024</strong>. The Federal Government situated the college campus directly within the grounds of the <strong>Confluence University of Science and Technology (CUSTECH)</strong> in Osara, Adavi Local Government Area, Kogi State.
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Built in record time under President Bola Ahmed Tinubu's Renewed Hope Agenda, workers constructed a world-class educational edifice featuring technical workshops, lecture wings, and specialized clean-energy demonstration labs over just 24 months.
                </p>
              </div>
              <div className="order-1 md:order-1">
                <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 relative">
                  <img 
                    src="/ODODO-AND-DG.jpg" 
                    alt="Construction site" 
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gray-900/80 p-3 text-center">
                    <span className="text-xs text-white font-semibold">Construction in record time (2024-2026)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expansion (Green Hydrogen) Section */}
            <div className="bg-gray-50 rounded-3xl p-8 md:p-10 space-y-6 border border-gray-200">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3">
                  <img 
                    src="/Hydrogen - Copy.jpg" 
                    alt="Green Hydrogen" 
                    className="w-full h-48 object-cover rounded-2xl shadow-md"
                  />
                </div>
                <div className="md:w-2/3 space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-barecks-gold/20 text-barecks-gold text-xs font-bold uppercase tracking-wider">
                    Technological Expansion
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-gray-900">The Green Hydrogen Addition</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    During its developmental phase, the technical scope of the college was expanded to match international benchmarks. Beyond basic solar wiring, the facility integrated infrastructure to house <strong>Africa's first Green Hydrogen Research and Demonstration Pilot Plant</strong>, making it a regional technological hub for the entire African continent.
                  </p>
                </div>
              </div>
            </div>

            {/* Commissioning Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="order-2 md:order-1 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-barecks-gold/20 text-barecks-gold text-xs font-bold uppercase tracking-wider">
                  August 4, 2026
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-gray-900">The Grand Commissioning</h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  On August 4, 2026, the facility was officially unveiled to the public in a high-profile state ceremony. 
                </p>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-2">
                  <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Key Dignitaries Present</h4>
                  <ul className="list-disc list-inside text-xs text-gray-600 space-y-1">
                    <li><strong>President Bola Ahmed Tinubu</strong> (Represented by Vice President Kashim Shettima, who cut the ceremonial ribbon)</li>
                    <li><strong>Alhaji Ahmed Usman Ododo</strong> (Executive Governor of Kogi State)</li>
                    <li><strong>Dr. Kingsley Tochukwu Udeh, SAN</strong> (Honourable Minister of Innovation, Science and Technology)</li>
                    <li><strong>Dr. Mustapha Abdullahi</strong> (Director-General and Chief Executive Officer, Energy Commission of Nigeria)</li>
                    <li><strong>Dr. Shuaibu Abubakar Audu</strong> (Honourable Minister of Steel Development)</li>
                    <li><strong>Alhaji Yahaya Adoza Bello</strong> (Former Governor of Kogi State)</li>
                    <li><strong>Professor Abdulrahman Asipita Salawu</strong> (Vice-Chancellor of CUSTECH)</li>
                  </ul>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 relative">
                  <img 
                    src="/hero-1 - Copy.jpg" 
                    alt="Commissioning ceremony" 
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gray-900/80 p-3 text-center">
                    <span className="text-xs text-white font-semibold">Ribbon-cutting ceremony on August 4, 2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Operational Readiness Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 space-y-4">
                <h3 className="text-lg font-black text-gray-900">The First Batch</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  BARECKS immediately announced an induction of an initial class of <strong>50 foundational trainees</strong> upon commissioning. The curriculum is structured around practical, industry-focused vocational training focusing on the installation, operation, maintenance, and distribution of solar systems, wind technologies, and green hydrogen energy applications.
                </p>
              </div>
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 space-y-4">
                <h3 className="text-lg font-black text-gray-900">No Barriers to Entry</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  True to its name, the admissions structure explicitly accommodates individuals irrespective of their educational history or background. The goal is to directly lift rural households out of energy poverty by turning local citizens into certified green energy technicians.
                </p>
              </div>
            </div>
          </div>
        );
      case 'about-structure':
        return (
          <div className="pt-36 pb-16 max-w-5xl mx-auto px-6 space-y-8">
            <div className="bg-emerald-900 text-white p-10 rounded-3xl shadow-lg">
              <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Governance & Administration</span>
              <h1 className="text-3xl md:text-4xl font-black mt-2 mb-3">Organisational Structure</h1>
              <p className="text-sm text-emerald-100 max-w-2xl leading-relaxed">
                Operated under the direct supervision of the Energy Commission of Nigeria (ECN) in partnership with the Confluence University of Science and Technology (CUSTECH), Osara.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-2">
                <div className="w-12 h-12 bg-emerald-50 text-barecks-green rounded-xl flex items-center justify-center mx-auto font-bold text-lg">ECN</div>
                <h4 className="font-bold text-gray-900">Energy Commission of Nigeria</h4>
                <p className="text-xs text-gray-500">Apex supervisory body.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-2">
                <div className="w-12 h-12 bg-emerald-50 text-barecks-green rounded-xl flex items-center justify-center mx-auto font-bold text-lg">CUSTECH</div>
                <h4 className="font-bold text-gray-900">Host Institution (CUSTECH)</h4>
                <p className="text-xs text-gray-500">Osara Campus host & collaborator.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-2">
                <div className="w-12 h-12 bg-emerald-50 text-barecks-green rounded-xl flex items-center justify-center mx-auto font-bold text-lg">BARECKS</div>
                <h4 className="font-bold text-gray-900">College Directorate</h4>
                <p className="text-xs text-gray-500">Training & fieldwork management.</p>
              </div>
            </div>
          </div>
        );
      case 'about-management':
        return (
          <div className="pt-36 pb-20 max-w-5xl mx-auto px-6 space-y-16">
            {/* Header */}
            <div className="bg-emerald-900 text-white p-10 rounded-3xl shadow-lg text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
              <div className="relative z-10">
                <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Leadership</span>
                <h1 className="text-3xl md:text-5xl font-black mt-2 mb-4">The Management</h1>
                <p className="text-sm md:text-base text-emerald-100 max-w-3xl mx-auto leading-relaxed">
                  Guided by seasoned energy administrators, academic researchers, and technical instructors dedicated to rural empowerment.
                </p>
              </div>
            </div>

            {/* Management Hero Image Section */}
            <div className="w-full rounded-3xl overflow-hidden shadow-xl border border-gray-200 relative">
              <img 
                src="/hero-3 - Copy.jpg" 
                alt="BARECKS Management Team" 
                className="w-full h-64 md:h-96 object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-gray-950 via-gray-950/70 to-transparent p-6 text-center">
                <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest block mb-1">Executive & Management Profile</span>
                <h2 className="text-xl md:text-2xl font-bold text-white">Leadership Team of BARECKS & ECN</h2>
              </div>
            </div>

            {/* Executive Leadership Section (3 Cards) */}
            <div className="space-y-8">
              <div className="flex justify-center">
                <span className="px-6 py-2 rounded-full bg-emerald-50 text-barecks-green text-xs font-bold uppercase tracking-wider border border-emerald-100">
                  Executive Leadership
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
               
                {/* Card - President of Nigeria */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="p-3 pb-0">
                    <img src="/TINUBU88.jpg" alt="Bola Ahmed Tinubu" className="w-full h-auto object-cover rounded-md border border-gray-100" />
                  </div>
                  <div className="p-4 text-center border-t border-gray-100 mt-3">
                    <h4 className="font-bold text-emerald-700 text-base">Bola Ahmed Tinubu, GCFR</h4>
                    <p className="text-[10px] sm:text-xs text-gray-700 font-medium mt-1 leading-tight">
                      President and Commander-in-Chief<br />Federal Republic of Nigeria
                    </p>
                  </div>
                </div>

                {/* Card - DG ECN */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="p-3 pb-0">
                    <img src="/DG ECN.jpg" alt="Dr. Mustapha Abdullahi" className="w-full h-auto object-cover rounded-md border border-gray-100" />
                  </div>
                  <div className="p-4 text-center border-t border-gray-100 mt-3">
                    <h4 className="font-bold text-emerald-700 text-base">Dr. Mustapha Abdullahi</h4>
                    <p className="text-[10px] sm:text-xs text-gray-700 font-medium mt-1 leading-tight">
                      Director General/Chief Executive Officer<br />Energy Commission of Nigeria
                    </p>
                  </div>
                </div>

                {/* Card 3 - Executive Member */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="p-3 pb-0">
                    <img src="/third-executive.jpg" alt="Executive Member" className="w-full h-auto object-cover rounded-md border border-gray-100" />
                  </div>
                  <div className="p-4 text-center border-t border-gray-100 mt-3">
                    <h4 className="font-bold text-emerald-700 text-base">Executive Member</h4>
                    <p className="text-[10px] sm:text-xs text-gray-700 font-medium mt-1 leading-tight">
                      Executive Leadership Role<br />Energy Commission of Nigeria
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Management Team Section (5 Cards) */}
            <div className="space-y-8">
              <div className="flex justify-center">
                <span className="px-6 py-2 rounded-full bg-emerald-50 text-barecks-green text-xs font-bold uppercase tracking-wider border border-emerald-100">
                  Management Team
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
                
                {/* Card 1 */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="p-3 pb-0">
                    <img src="/afolabi-rasheed.jpg" alt="Mr. Afolabi Rasheed" className="w-full h-auto object-cover rounded-md border border-gray-100" />
                  </div>
                  <div className="p-3 text-center border-t border-gray-100 mt-2">
                    <h4 className="font-bold text-gray-800 text-xs">Mr. Afolabi Rasheed</h4>
                    <p className="text-[9px] text-gray-500 font-medium mt-0.5">Head, Budget & Audit</p>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="p-3 pb-0">
                    <img src="/ogundare-ifoluwa.jpg" alt="Mrs. Ogundare Ifoluwa" className="w-full h-auto object-cover rounded-md border border-gray-100" />
                  </div>
                  <div className="p-3 text-center border-t border-gray-100 mt-2">
                    <h4 className="font-bold text-gray-800 text-xs">Mrs. Ogundare Ifoluwa</h4>
                    <p className="text-[9px] text-gray-500 font-medium mt-0.5">Head, Human Resources</p>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="p-3 pb-0">
                    <img src="/odunodu-wisla.jpg" alt="Mr. Odunodu Wisla" className="w-full h-auto object-cover rounded-md border border-gray-100" />
                  </div>
                  <div className="p-3 text-center border-t border-gray-100 mt-2">
                    <h4 className="font-bold text-gray-800 text-xs">Mr. Odunodu Wisla</h4>
                    <p className="text-[9px] text-gray-500 font-medium mt-0.5">Head, Technical Services</p>
                  </div>
                </div>

                {/* Card 4 */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="p-3 pb-0">
                    <img src="/dosunmu-olutosin.jpg" alt="Barr. Mrs. Dosunmu Olutosin" className="w-full h-auto object-cover rounded-md border border-gray-100" />
                  </div>
                  <div className="p-3 text-center border-t border-gray-100 mt-2">
                    <h4 className="font-bold text-gray-800 text-xs">Barr. Mrs. Dosunmu Olutosin</h4>
                    <p className="text-[9px] text-gray-500 font-medium mt-0.5">Head, Legal Unit</p>
                  </div>
                </div>

                {/* Card 5 */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="p-3 pb-0">
                    <img src="/fifth-manager.jpg" alt="Manager" className="w-full h-auto object-cover rounded-md border border-gray-100" />
                  </div>
                  <div className="p-3 text-center border-t border-gray-100 mt-2">
                    <h4 className="font-bold text-gray-800 text-xs">Management Member</h4>
                    <p className="text-[9px] text-gray-500 font-medium mt-0.5">Head, Department</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        );
      case 'about-mandate':
        return (
          <div className="pt-36 pb-16 max-w-5xl mx-auto px-6 space-y-8">
            <div className="bg-emerald-900 text-white p-10 rounded-3xl shadow-lg">
              <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Institutional Goals</span>
              <h1 className="text-3xl md:text-4xl font-black mt-2 mb-3">Mandate</h1>
              <p className="text-sm text-emerald-100 max-w-2xl leading-relaxed">
                Established under the Energy Commission of Nigeria (ECN) to spearhead renewable energy education and technical workforce development across Nigeria.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Core Objectives</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-barecks-green mt-2 flex-shrink-0"></span>
                  <span>Train barefoot solar engineers and technicians capable of installing and maintaining renewable energy systems in unserved communities.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-barecks-green mt-2 flex-shrink-0"></span>
                  <span>Promote research, development, and commercialization of indigenous renewable energy technologies.</span>
                </li>
              </ul>
            </div>
          </div>
        );
      case 'about-energy-policy':
        return (
          <div className="pt-36 pb-16 max-w-5xl mx-auto px-6 space-y-8">
            <div className="bg-emerald-900 text-white p-10 rounded-3xl shadow-lg">
              <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">National Framework</span>
              <h1 className="text-3xl md:text-4xl font-black mt-2 mb-3">Energy Policy</h1>
              <p className="text-sm text-emerald-100 max-w-2xl leading-relaxed">
                Aligning with Nigeria's National Energy Policy to ensure sustainable, reliable, and affordable clean energy access for all sectors.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Strategic Alignment</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                BARECKS operationalizes federal directives by bridging the gap between energy policy formulation and grassroots technical deployment, ensuring rural communities actively participate in the clean energy transition.
              </p>
            </div>
          </div>
        );
      case 'about-quality-policy':
        return (
          <div className="pt-36 pb-16 max-w-5xl mx-auto px-6 space-y-8">
            <div className="bg-emerald-900 text-white p-10 rounded-3xl shadow-lg">
              <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Excellence Standards</span>
              <h1 className="text-3xl md:text-4xl font-black mt-2 mb-3">Quality Policy</h1>
              <p className="text-sm text-emerald-100 max-w-2xl leading-relaxed">
                Commitment to delivering world-class technical education and internationally recognized certification standards.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Standard Assurance</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                The college maintains rigorous quality control across training modules, laboratory equipment calibration, and instructor competency to ensure graduates meet global industry benchmarks.
              </p>
            </div>
          </div>
        );
      case 'about-hse-policy':
        return (
          <div className="pt-36 pb-16 max-w-5xl mx-auto px-6 space-y-8">
            <div className="bg-emerald-900 text-white p-10 rounded-3xl shadow-lg">
              <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Safety First</span>
              <h1 className="text-3xl md:text-4xl font-black mt-2 mb-3">HSE Policy</h1>
              <p className="text-sm text-emerald-100 max-w-2xl leading-relaxed">
                Health, Safety, and Environment (HSE) protocols govern all workshop activities, electrical installations, and research laboratories.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Operational Safety</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                All trainees, staff, and researchers undergo mandatory safety briefings, use personal protective equipment (PPE), and adhere strictly to international safety standards when handling power electronics and green hydrogen facilities.
              </p>
            </div>
          </div>
        );
      case 'about-partnership':
        return (
          <div className="pt-36 pb-20 max-w-5xl mx-auto px-6 space-y-16">
            {/* Header */}
            <div className="bg-emerald-900 text-white p-10 rounded-3xl shadow-lg text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
              <div className="relative z-10">
                <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Collaborative Growth</span>
                <h1 className="text-3xl md:text-5xl font-black mt-2 mb-4">Partnership</h1>
                <p className="text-sm md:text-base text-emerald-100 max-w-3xl mx-auto leading-relaxed">
                  Forging strategic alliances with governmental agencies, academic institutions, and international clean energy stakeholders.
                </p>
              </div>
            </div>

            {/* Partnership Hero Image Section */}
            <div className="w-full rounded-3xl overflow-hidden shadow-xl border border-gray-200 relative">
              <img 
                src="/partnership ecn.jpg" 
                alt="Partnership and Collaborations" 
                className="w-full h-64 md:h-96 object-cover"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-gray-950 via-gray-950/70 to-transparent p-6 text-center">
                <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest block mb-1">Building Sustainable Alliances</span>
                <h2 className="text-xl md:text-2xl font-bold text-white">Strategic Collaborations for a Green Future</h2>
              </div>
            </div>
            
            {/* Current Partners Section */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-gray-900 text-center">Our Current Partners</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center">
                  <div className="w-32 h-32 rounded-2xl overflow-hidden bg-white flex items-center justify-center p-4 border border-gray-100">
                    <img 
                      src="/ecn-logo.png" 
                      alt="Energy Commission of Nigeria Logo" 
                      className="w-full h-full object-contain"
                      onError={(e) => { e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="%2300a651" stroke-width="2"%3E%3Crect x="2" y="2" width="20" height="20" rx="4"/%3E%3Ctext x="12" y="16" text-anchor="middle" font-size="8" fill="%2300a651" font-family="sans-serif"%3EECN%3C/text%3E%3C/svg%3E'; }}
                    />
                  </div>
                  <h4 className="font-bold text-gray-900 mt-3">Energy Commission of Nigeria</h4>
                  <p className="text-xs text-gray-500 text-center">Apex Supervisory Body</p>
                </div>
                
                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center">
                  <div className="w-32 h-32 rounded-2xl overflow-hidden bg-white flex items-center justify-center p-4 border border-gray-100">
                    <img 
                      src="/custech.jpg" 
                      alt="CUSTECH Logo" 
                      className="w-full h-full object-contain"
                      onError={(e) => { e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="%2300a651" stroke-width="2"%3E%3Crect x="2" y="2" width="20" height="20" rx="4"/%3E%3Ctext x="12" y="16" text-anchor="middle" font-size="8" fill="%2300a651" font-family="sans-serif"%3ECUSTECH%3C/text%3E%3C/svg%3E'; }}
                    />
                  </div>
                  <h4 className="font-bold text-gray-900 mt-3">CUSTECH, Osara</h4>
                  <p className="text-xs text-gray-500 text-center">Host Institution & Collaborator</p>
                </div>
              </div>
            </div>

            {/* Call for Future Partners */}
            <div className="bg-emerald-50 border-2 border-dashed border-emerald-300 rounded-2xl p-8 text-center space-y-4">
              <h3 className="text-lg font-bold text-gray-900">🤝 Interested in Partnering with BARECKS?</h3>
              <p className="text-sm text-gray-700 max-w-2xl mx-auto leading-relaxed">
                We welcome collaborations with organizations, institutions, and stakeholders committed to advancing renewable energy education, research, and community development in Nigeria and beyond.
              </p>
              <button 
                onClick={() => setCurrentView('contact')}
                className="inline-block px-8 py-3 bg-barecks-green text-white font-bold rounded-xl text-sm shadow-md hover:bg-emerald-800 transition-all cursor-pointer"
              >
                Contact Us to Partner
              </button>
              <p className="text-xs text-gray-500">Become a partner in driving sustainable energy transformation</p>
            </div>
          </div>
        );

      // Impact Page View
      case 'impact':
        return (
          <div className="pt-32">
            <ImpactSection />
          </div>
        );

      // Donation Page View
      case 'donation':
        return <Donation />;

      // Detailed Curriculum View (Triggered by Explore Curriculum)
      case 'curriculum':
        return (
          <div className="pt-36 pb-20 max-w-5xl mx-auto px-6 space-y-10">
            <div className="bg-emerald-950 text-white p-10 rounded-3xl shadow-lg space-y-3">
              <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Academic & Vocational Framework</span>
              <h1 className="text-3xl md:text-5xl font-black">Explore Curriculum & Certification</h1>
              <p className="text-sm md:text-base text-emerald-100 max-w-3xl leading-relaxed">
                The Energy Commission of Nigeria (ECN) offers a dual-track curriculum at the Barefoot Renewable Energy College (BARECKS). It combines vocational/field-based technical training for rural and illiterate trainees with advanced scientific research for academic students.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-xl font-black text-gray-900">The "Barefoot Model" Approach</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Because the institution utilizes the internationally recognized "Barefoot Model", the curriculum focuses heavily on hands-on, practical competence rather than purely theoretical or written instruction.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                The curriculum is divided across several dedicated laboratories and specialized tech modules:
              </p>

              <div className="space-y-6 pt-4">
                <div className="border-l-4 border-barecks-green pl-4 space-y-2">
                  <h4 className="font-bold text-gray-900 text-base">1. Solar & Photovoltaic Technologies</h4>
                  <ul className="list-disc list-inside text-xs md:text-sm text-gray-600 space-y-1">
                    <li><strong>PV Systems Installation:</strong> Sizing, mounting, and wiring solar panels for residential and commercial spaces.</li>
                    <li><strong>Solar Thermal Systems:</strong> Designing and maintaining solar water heaters, cookers, and dryers.</li>
                    <li><strong>Inverter & Power Electronics:</strong> Component-level troubleshooting and repair of solar inverters and charge controllers.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-barecks-green pl-4 space-y-2">
                  <h4 className="font-bold text-gray-900 text-base">2. Battery Storage & Power Management</h4>
                  <ul className="list-disc list-inside text-xs md:text-sm text-gray-600 space-y-1">
                    <li><strong>Battery Bank Maintenance:</strong> Managing lithium-ion and lead-acid storage systems.</li>
                    <li><strong>Mini-Grid Simulation:</strong> Training on hybrid mini-grids, smart metering, and decentralized power distribution.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-barecks-green pl-4 space-y-2">
                  <h4 className="font-bold text-gray-900 text-base">3. Alternative & Emerging Bioenergies</h4>
                  <ul className="list-disc list-inside text-xs md:text-sm text-gray-600 space-y-1">
                    <li><strong>Bioenergy Systems:</strong> Operating biomass gasifiers and biogas digesters for cooking and rural electricity.</li>
                    <li><strong>Wind Energy Modules:</strong> Basics of small-scale wind turbine installation and mechanical maintenance.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-barecks-green pl-4 space-y-2">
                  <h4 className="font-bold text-gray-900 text-base">4. Advanced & Future Energy Technologies</h4>
                  <ul className="list-disc list-inside text-xs md:text-sm text-gray-600 space-y-1">
                    <li><strong>Green Hydrogen Production:</strong> Practical demonstrations on hydrogen fuel generation using their on-site pilot plant.</li>
                    <li><strong>Electric Vehicle (EV) Infrastructure:</strong> Setting up and managing EV charging stations and battery-swapping modules.</li>
                    <li><strong>Energy Efficiency:</strong> Auditing and implementing energy-saving methods for industrial and domestic appliances.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-3">
                <h3 className="text-lg font-black text-gray-900">Program Length & Structure</h3>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  Because BARECKS operates as a hybrid vocational-academic institution, course durations vary depending on the chosen track:
                </p>
                <ul className="space-y-2 text-xs md:text-sm text-gray-600">
                  <li><strong>Vocational & Rural Skills Track:</strong> Intensive short-term timeline (3 to 6 months) focusing entirely on practical mastery.</li>
                  <li><strong>Academic & Research Track (CUSTECH Co-program):</strong> Structured for 1 to 2 years of specialized study.</li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-3">
                <h3 className="text-lg font-black text-gray-900">Certification Standards</h3>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  Graduates are awarded Internationally Recognized Certificates of Proficiency. President Bola Ahmed Tinubu highlighted that certificates issued in Osara command global industry authority, validating skills across Africa and Europe.
                </p>
              </div>
            </div>

            <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 space-y-4">
              <h3 className="text-lg font-black text-gray-900">Selection Process & Enrollment</h3>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                <strong>No Formal Educational Barriers:</strong> Formal literacy, high school certifications, or JAMB results are not required for the grassroots vocational track.
              </p>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                <strong>Community-Led Nominations:</strong> The Energy Commission of Nigeria (ECN) collaborates directly with traditional rulers and local leaders to nominate candidates committed to returning to their off-grid villages.
              </p>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                <strong>Enrollment:</strong> Academic applicants process screening through the CUSTECH UPASE Portal; vocational entry is coordinated through ECN field selection cycles.
              </p>
            </div>
          </div>
        );

      case 'programs':
        return <div className="pt-28"><Programs onExploreCurriculum={() => setCurrentView('curriculum')} /></div>;
      case 'news':
        return (
          <div className="pt-32 pb-16 max-w-7xl mx-auto px-6">
            <div className="mb-8">
              <span className="text-barecks-green text-xs font-bold uppercase tracking-widest">Latest Updates</span>
              <h1 className="text-3xl font-black text-gray-900">News & Announcements</h1>
            </div>
            <NewsGrid key={refreshKey} isAdmin={false} />
          </div>
        );
      case 'contact':
        return <div className="pt-28"><Contact /></div>;
      default:
        return (
          <>
            <Hero />
            <About setCurrentView={setCurrentView} />
            
            {/* ADDED VIDEO SECTION HERE */}
            <VideoSection />

            <ImpactSection />
            <Programs onExploreCurriculum={() => setCurrentView('curriculum')} />
            <NewsGrid key={refreshKey} isAdmin={false} />
            <Contact />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 relative">
      <Navbar 
        onOpenLogin={() => setShowLoginModal(true)} 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
      />
      
      {renderPageView()}
      
      {/* Footer */}
      <footer className="bg-gray-950 text-white py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: Brand Info */}
          <div>
            <h3 className="text-lg font-black tracking-tight mb-3">BARECKS OSARA</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Barefoot Renewable Energy College (BARECKS) is a flagship institution of the Energy Commission of Nigeria (ECN) at CUSTECH Osara, Kogi State.
            </p>
          </div>

          {/* Column 2: Quick Links & Social Icons (Spanning 2 columns for proper spacing between links and location) */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Quick Links Sub-column */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-barecks-gold">Quick Links</h4>
              <ul className="space-y-2 text-xs text-gray-400">
                <li><button onClick={() => setCurrentView('home')} className="hover:text-white text-left cursor-pointer">Home Portal</button></li>
                <li><button onClick={() => setCurrentView('impact')} className="hover:text-white text-left cursor-pointer">Impact & Milestones</button></li>
                <li><button onClick={() => setCurrentView('programs')} className="hover:text-white text-left cursor-pointer">Technical Tracks</button></li>
                <li><button onClick={() => setCurrentView('donation')} className="hover:text-white text-left cursor-pointer">Donate</button></li>
                <li><button onClick={() => setCurrentView('contact')} className="hover:text-white text-left cursor-pointer">Contact Us</button></li>
                <li><button onClick={() => setShowLoginModal(true)} className="hover:text-white text-left cursor-pointer">Admin Portal Login</button></li>
              </ul>
            </div>

            {/* Social Icons & Campus Location Sub-column */}
            <div>
              {/* Social Icons (Between Quick Links and Location) */}
              <div className="mb-8">
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-barecks-gold">Follow Us</h4>
                <div className="flex gap-3">
                  {/* Facebook */}
                  <a href="###" target="_blank" rel="noopener noreferrer" className="bg-[#1877F2] hover:bg-[#166FE5] p-2.5 rounded-lg transition-colors flex items-center justify-center" aria-label="Facebook">
                    <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  {/* Instagram */}
                  <a href="###" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-tr from-[#F9CE34] via-[#E1306C] to-[#833AB4] hover:opacity-90 p-2.5 rounded-lg transition-opacity flex items-center justify-center" aria-label="Instagram">
                    <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  </a>
                  {/* X (Twitter) */}
                  <a href="###" target="_blank" rel="noopener noreferrer" className="bg-black hover:bg-gray-900 p-2.5 rounded-lg transition-colors flex items-center justify-center border border-gray-700" aria-label="X (Twitter)">
                    <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  {/* YouTube */}
                  <a href="###" target="_blank" rel="noopener noreferrer" className="bg-[#FF0000] hover:bg-[#CC0000] p-2.5 rounded-lg transition-colors flex items-center justify-center" aria-label="YouTube">
                    <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </a>
                </div>
              </div>

              {/* Campus Location Sub-column (Moved here) */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-barecks-gold">Campus Location</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Confluence University of Science and Technology (CUSTECH), Osara Campus, Kogi State, Nigeria.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-900 text-center text-xs text-gray-500">
         Copyright © 2026 Barefoot Renewable Energy College (BARECKS) | All Rights Reserved.
         <br />Designed by Mr. Seidu Yakubu Faruna ( Corp Member - FC/26A/14427 )
        </div>
      </footer>

      {/* Login Pop-up Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100">
            <div className="bg-gray-900 text-white p-6 flex justify-between items-center">
              <div>
                <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Restricted Access</span>
                <h3 className="text-xl font-black">Admin Portal Login</h3>
              </div>
              <button onClick={() => setShowLoginModal(false)} className="text-gray-400 hover:text-white text-xl font-bold cursor-pointer">
                &times;
              </button>
            </div>
            
            <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
              {loginError && (
                <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-bold border border-red-200">
                  {loginError}
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Username</label>
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Enter admin username"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter admin password"
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-xs font-semibold cursor-pointer"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
              <button 
                type="submit"
                className="w-full py-3.5 bg-barecks-green text-white font-bold rounded-xl text-sm shadow-md hover:bg-emerald-800 transition-all cursor-pointer mt-2"
              >
                Authenticate & Enter Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      <AIChatWidget />
    </div> 
  );
}