import React, { useState } from 'react';

const DEFAULT_API_BASE_URL =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? '/barecks-api'
    : (import.meta.env.VITE_API_URL || 'https://barefoot-renewable-backend.onrender.com');

export default function AIChatWidget({ API_BASE_URL = DEFAULT_API_BASE_URL }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am your BARECKS & ECN Virtual Guide. Ask me anything about our energy programs, campus in Osara, or latest news!',
      sources: [],
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const formatMessageText = (text) => {
    if (!text) return '';
    return text.replace(/\*/g, '');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg, sources: [] }]);
    setInput('');
    setLoading(true);

    fetch(`${API_BASE_URL}/news_app/api.php?route=chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg })
    })
    .then(async res => {
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || data.details || 'Sorry, I encountered an error processing your request.');
      }
      return data;
    })
    .then(data => {
      setLoading(false);
      if (data.reply) {
        setMessages(prev => [
          ...prev,
          {
            sender: 'ai',
            text: data.reply,
            sources: Array.isArray(data.sources) ? data.sources : [],
          }
        ]);
      } else {
        console.error('PHP Error Details:', data);
        setMessages(prev => [
          ...prev,
          { sender: 'ai', text: data.error || data.details || 'No valid response received.', sources: [] }
        ]);
      }
    })
    .catch((err) => {
      console.error('Chat fetch error:', err);
      setLoading(false);
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: err.message || 'Network error connecting to the AI backend service.', sources: [] }
      ]);
    });
  };

  return (
    <div className={isFullscreen ? 'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4' : 'fixed bottom-6 right-6 z-50'}>
      {!isOpen && (
        <button
          onClick={() => { setIsOpen(true); setIsFullscreen(false); }}
          className="flex items-center gap-2 px-5 py-3 rounded-full bg-barecks-green text-white font-bold shadow-2xl hover:bg-emerald-800 transition-all transform hover:scale-105 cursor-pointer"
        >
          <span className="text-lg">💬</span>
          <span className="text-sm tracking-wide">Ask BARECKS & ECN AI</span>
        </button>
      )}

      {isOpen && (
        <div className={`bg-white shadow-2xl border border-gray-200 overflow-hidden flex flex-col transition-all duration-300 ${
          isFullscreen
            ? 'w-full max-w-4xl h-[90vh] rounded-2xl'
            : 'w-80 sm:w-96 rounded-2xl h-[500px]'
        }`}>
          <div className="bg-barecks-green text-white p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <div>
                <h4 className="font-bold text-sm">Virtual Guide | ECN & BARECKS</h4>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                title={isFullscreen ? 'Restore size' : 'Expand to fullscreen'}
                className="text-white hover:bg-emerald-800 p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
              >
                {isFullscreen ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" /></svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
                )}
              </button>
              <button
                onClick={() => { setIsOpen(false); setIsFullscreen(false); }}
                className="text-white hover:bg-emerald-800 font-bold text-lg px-2.5 py-0.5 rounded-lg cursor-pointer"
              >
                &times;
              </button>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50 text-sm font-semibold">
            {messages.map((msg, index) => (
              <div key={index} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] p-3.5 rounded-xl leading-relaxed whitespace-pre-wrap ${
                  msg.sender === 'user'
                    ? 'bg-barecks-green text-white rounded-br-none font-semibold text-sm'
                    : 'bg-white text-gray-900 border border-gray-200 shadow-sm rounded-bl-none font-semibold text-sm'
                }`}>
                  {formatMessageText(msg.text)}
                </div>
                {msg.sender === 'ai' && Array.isArray(msg.sources) && msg.sources.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[85%]">
                    {msg.sources.slice(0, 3).map((url, sIdx) => (
                      <a
                        key={sIdx}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold text-barecks-green bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full hover:bg-emerald-100 transition-colors"
                      >
                        Source {sIdx + 1} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-700 border border-gray-200 p-3 rounded-xl text-sm font-semibold animate-pulse">
                  AI is searching ECN records...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-200 flex gap-2 shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about ECN news or BARECKS..."
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-900 focus:outline-none focus:border-barecks-green"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-barecks-green text-white rounded-lg font-bold text-xs hover:bg-emerald-800 disabled:opacity-60 transition-all cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}