// components/Donation.jsx
import React, { useState } from 'react';
import { Heart, CreditCard, Send, CheckCircle } from 'lucide-react';

export default function Donation() {
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDonation = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleAmountSelect = (amount) => {
    setDonationAmount(amount);
    setCustomAmount('');
  };

  return (
    <section className="pt-32 pb-20 bg-gradient-to-b from-emerald-50/30 to-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Hero Image */}
        <div className="w-full rounded-3xl overflow-hidden shadow-xl mb-10">
          <img 
            src="/donation-hero.jpg" 
            alt="Support Clean Energy Education at BARECKS" 
            className="w-full h-64 md:h-80 lg:h-96 object-cover object-center"
            onError={(e) => { 
              e.target.onerror = null;
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400"%3E%3Crect width="1200" height="400" fill="%23065f46"/%3E%3Ctext x="600" y="180" text-anchor="middle" font-size="32" fill="%23fbbf24" font-family="sans-serif" font-weight="bold"%3ESupport Clean Energy Education%3C/text%3E%3Ctext x="600" y="230" text-anchor="middle" font-size="20" fill="%23ffffff" font-family="sans-serif"%3EDonate to Empower BARECKS%3C/text%3E%3C/svg%3E';
            }}
          />
          {/* Optional: Overlay gradient on hero image */}
          <div className="relative -mt-16 md:-mt-20 lg:-mt-24 mx-4 md:mx-8">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg border border-white/20">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-barecks-green px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <Heart className="w-4 h-4" /> Support BARECKS
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                Donate to Empower <br />
                <span className="text-barecks-green">Clean Energy Education</span>
              </h1>
              <p className="text-gray-600 mt-2 max-w-2xl leading-relaxed text-sm md:text-base">
                Your generous contributions help us train more barefoot renewable energy engineers, 
                expand our green hydrogen research, and bring sustainable energy to underserved communities across Nigeria.
              </p>
            </div>
          </div>
        </div>

        {isSubmitted ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center border-2 border-emerald-100 mt-8">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-barecks-green" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-3">Thank You for Your Donation! 🙏</h2>
            <p className="text-gray-600 leading-relaxed max-w-md mx-auto">
              Your contribution will directly support our mission to train renewable energy technicians, 
              empower rural communities, and drive Nigeria's clean energy transition.
            </p>
            <div className="mt-8 p-4 bg-emerald-50 rounded-xl text-sm text-gray-700">
              <p className="font-bold text-barecks-green">What your donation supports:</p>
              <ul className="mt-2 space-y-1 text-gray-600">
                <li>⚡ Training materials and equipment</li>
                <li>🌱 Solar panel installations in rural communities</li>
                <li>🧪 Green hydrogen research and development</li>
                <li>👩‍🏫 Scholarships for underserved students</li>
              </ul>
            </div>
            <button 
              onClick={() => { setIsSubmitted(false); setDonationAmount(''); setDonorName(''); setDonorEmail(''); }}
              className="mt-8 px-8 py-3 bg-barecks-green text-white font-bold rounded-xl hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              Make Another Donation
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 mt-8">
            <form onSubmit={handleDonation} className="space-y-8">
              
              {/* Donation Amount Selection */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Select Donation Amount</label>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {['₦5,000', '₦10,000', '₦25,000', '₦50,000', '₦100,000'].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => handleAmountSelect(amount)}
                      className={`py-3 rounded-xl border-2 text-sm font-bold transition-all cursor-pointer ${
                        donationAmount === amount 
                          ? 'border-barecks-green bg-emerald-50 text-barecks-green' 
                          : 'border-gray-200 hover:border-emerald-300 text-gray-700 hover:bg-emerald-50/50'
                      }`}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Amount */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Or Enter Custom Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">₦</span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => { setCustomAmount(e.target.value); setDonationAmount(''); }}
                    placeholder="Enter amount in Naira"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-barecks-green text-sm"
                    min="100"
                  />
                </div>
              </div>

              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-barecks-green text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-barecks-green text-sm"
                    required
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div className="border-t border-gray-100 pt-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Payment Method</label>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200">
                    <input type="radio" name="paymentMethod" defaultChecked className="accent-barecks-green" />
                    <span className="text-sm font-medium text-gray-700">Bank Transfer</span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200">
                    <input type="radio" name="paymentMethod" className="accent-barecks-green" />
                    <span className="text-sm font-medium text-gray-700">Card Payment</span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200">
                    <input type="radio" name="paymentMethod" className="accent-barecks-green" />
                    <span className="text-sm font-medium text-gray-700">USSD</span>
                  </div>
                </div>
              </div>

              {/* Donation Impact Message */}
              <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                <p className="text-sm text-gray-700 flex items-center gap-2">
                  <span className="text-xl">💚</span>
                  Your donation will directly impact lives by providing clean energy education and empowering rural communities.
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-4 bg-barecks-green text-white font-bold rounded-xl text-sm shadow-md hover:bg-emerald-800 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isLoading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Donate Now
                  </>
                )}
              </button>

              <p className="text-xs text-gray-400 text-center">
                🔒 Secure payment processing. Your information is protected.
              </p>
            </form>
          </div>
        )}

        {/* Why Donate Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center space-y-2 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-barecks-green rounded-xl flex items-center justify-center mx-auto text-2xl">👩‍🏫</div>
            <h4 className="font-bold text-gray-900">Empower Students</h4>
            <p className="text-xs text-gray-500">Provide scholarships and training materials for aspiring renewable energy engineers.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center space-y-2 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-barecks-green rounded-xl flex items-center justify-center mx-auto text-2xl">🌍</div>
            <h4 className="font-bold text-gray-900">Expand Research</h4>
            <p className="text-xs text-gray-500">Support green hydrogen research and innovative clean energy solutions.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center space-y-2 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-barecks-green rounded-xl flex items-center justify-center mx-auto text-2xl">⚡</div>
            <h4 className="font-bold text-gray-900">Community Impact</h4>
            <p className="text-xs text-gray-500">Bring solar power and energy education to off-grid rural communities.</p>
          </div>
        </div>

      </div>
    </section>
  );
}