import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function NewsGrid({ isAdmin, onArticleDeleted, API_BASE_URL: propApiBaseUrl }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState(null); 
  const [isFullscreen, setIsFullscreen] = useState(false); 

  // Ensure we use the URL passed from App.jsx
  const API_BASE_URL = propApiBaseUrl || import.meta.env.VITE_API_URL || 'http://localhost:8080';

  const fetchNews = () => {
    fetch(`${API_BASE_URL}/api/news`)
      .then(res => res.json())
      .then(data => {
        setArticles(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch news:", err);
        setArticles([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchNews();
  }, [onArticleDeleted]);

  const handleDelete = (id, e) => {
    e.stopPropagation(); 
    if (!window.confirm("Are you sure you want to delete this article?")) return;

    fetch(`${API_BASE_URL}/api/admin/news/${id}`, {
      method: 'DELETE',
    })
    .then(res => {
      if (res.ok) {
        alert("Article deleted successfully!");
        fetchNews();
      } else {
        alert("Failed to delete article.");
      }
    })
    .catch(err => console.error(err));
  };

  const getFullImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    let baseUrl = API_BASE_URL;
    if (baseUrl.endsWith('/')) baseUrl = baseUrl.slice(0, -1);
    let cleanUrl = url;
    if (!cleanUrl.startsWith('/')) cleanUrl = '/' + cleanUrl;
    if (!cleanUrl.startsWith('/uploads/')) cleanUrl = '/uploads' + cleanUrl;
    return `${baseUrl}${cleanUrl}`;
  };

  return (
    <section id="news" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Animation */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <span className="text-barecks-green text-xs font-bold uppercase tracking-widest">Media & Press</span>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight mt-1">Latest Campus News & ECN Updates</h2>
          </div>
          <span className="text-xs text-gray-500 mt-2 md:mt-0 font-medium">Click any news image or headline to read full content</span>
        </motion.div>

        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading latest updates...</div>
        ) : articles.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No news articles published yet. Access the admin portal to publish one.</div>
        ) : (
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {articles.map((item) => (
              <motion.div 
                key={item.id} 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                }}
                onClick={() => { setSelectedArticle(item); setIsFullscreen(false); }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  {item.image_url && item.image_url.trim() !== "" && (
                    <div className="h-48 bg-emerald-950/10 overflow-hidden relative">
                      <img 
                        src={getFullImageUrl(item.image_url)} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="bg-white/90 text-gray-900 text-xs font-bold px-3 py-1.5 rounded-xl shadow">Read Full Article</span>
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-barecks-green text-[10px] font-bold uppercase tracking-wide">
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">{item.created_at}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug group-hover:text-barecks-green transition-colors">{item.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed mb-4">{item.snippet}</p>
                  </div>
                </div>
                <div className="p-6 flex items-center justify-between border-t border-gray-50 mt-auto pt-4">
                  <span className="text-xs font-bold text-barecks-green flex items-center gap-1">
                    Read Story &rarr;
                  </span>
                  {isAdmin && (
                    <button 
                      onClick={(e) => handleDelete(item.id, e)}
                      className="px-3 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>

      {/* Full Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto">
          <div className={`bg-white rounded-2xl shadow-2xl w-full transition-all duration-300 overflow-hidden flex flex-col my-auto ${
            isFullscreen ? 'max-w-none w-full h-screen sm:h-screen sm:rounded-none' : 'max-w-3xl max-h-[90vh]'
          }`}>
            
            {/* Modal Header */}
            <div className="bg-gray-900 text-white p-4 sm:p-6 flex justify-between items-center shrink-0">
              <div className="pr-4">
                <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">{selectedArticle.category} &bull; {selectedArticle.created_at}</span>
                <h3 className={`font-black mt-1 leading-snug ${isFullscreen ? 'text-lg sm:text-2xl' : 'text-base sm:text-lg'}`}>{selectedArticle.title}</h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button 
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs px-3 py-2 rounded-lg font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                >
                  {isFullscreen ? 'Minimize' : 'Fullscreen'}
                </button>
                <button 
                  onClick={() => setSelectedArticle(null)}
                  className="text-gray-400 hover:text-white text-2xl font-bold cursor-pointer p-1"
                >
                  &times;
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className={`overflow-y-auto space-y-6 flex-1 ${isFullscreen ? 'p-6 sm:p-12 md:p-16' : 'p-6 md:p-8'}`}>
              <div className={`mx-auto ${isFullscreen ? 'max-w-4xl space-y-8' : 'max-w-none space-y-6'}`}>
                
                {selectedArticle.image_url && (
                  <div className={`rounded-2xl overflow-hidden bg-gray-100 shadow-sm mx-auto ${isFullscreen ? 'max-h-[60vh] w-full flex items-center justify-center bg-gray-950' : 'max-h-80'}`}>
                    <img 
                      src={getFullImageUrl(selectedArticle.image_url)} 
                      alt={selectedArticle.title}
                      className={`object-cover ${isFullscreen ? 'max-h-[60vh] w-auto mx-auto' : 'w-full h-full'}`}
                    />
                  </div>
                )}
                
                <div className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-100">
                  <h4 className="text-xs font-bold text-barecks-green uppercase tracking-wider mb-1.5">Executive Summary</h4>
                  <p className={`font-medium text-gray-700 leading-relaxed ${isFullscreen ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'}`}>{selectedArticle.snippet}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Full Dispatch Content</h4>
                  <div className={`text-gray-800 leading-relaxed whitespace-pre-line font-sans ${isFullscreen ? 'text-base sm:text-lg leading-loose space-y-4' : 'text-sm'}`}>
                    {selectedArticle.body || selectedArticle.snippet}
                  </div>
                </div>

                {selectedArticle.gallery_urls && selectedArticle.gallery_urls.length > 0 && (
                  <div className="border-t border-gray-200 pt-6 mt-6">
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4">Photo Gallery</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {selectedArticle.gallery_urls.map((url, idx) => (
                        <div key={idx} className="rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-gray-50 border border-gray-100 aspect-square">
                          <img src={getFullImageUrl(url)} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-between items-center shrink-0">
              <span className="text-xs font-bold text-barecks-green">Energy Commission of Nigeria (ECN) Official Press</span>
              <button 
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold rounded-xl cursor-pointer transition-all"
              >
                Close Reader
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}