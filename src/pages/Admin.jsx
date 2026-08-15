import React, { useState, useEffect } from 'react';

export default function Admin({ onLogout, onArticleChanged, API_BASE_URL: propApiBaseUrl }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [snippet, setSnippet] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('Press Release');
  const [imageUrl, setImageUrl] = useState('');
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryFiles, setGalleryFiles] = useState([]);

  const API_BASE_URL = propApiBaseUrl || import.meta.env.VITE_API_URL || 'http://localhost:8080';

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

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = () => {
    fetch(`${API_BASE_URL}/api/news`)
      .then(res => res.json())
      .then(data => {
        setArticles(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => console.error(err));
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSnippet('');
    setBody('');
    setCategory('Press Release');
    setImageUrl('');
    setGalleryImages([]);
    setGalleryFiles([]);
  };

  const handleImageUpload = async (file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/upload`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setImageUrl(data.image_url);
        alert('Main image uploaded!');
      } else {
        alert('Failed to upload image: ' + data.error);
      }
    } catch (err) {
      alert('Error uploading image');
    }
  };

  const handleGalleryUpload = async (files) => {
    if (!files || files.length === 0) return;
    if (galleryImages.length + files.length > 10) {
      alert("You can only upload a maximum of 10 gallery images.");
      return;
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('image', file);

      try {
        const res = await fetch(`${API_BASE_URL}/api/admin/upload`, {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        if (res.ok) {
          setGalleryImages(prev => [...prev, data.image_url]);
        }
      } catch (err) {
        console.error("Error uploading gallery image", err);
      }
    }
    alert("Gallery images uploaded successfully!");
  };

  const handleGalleryFileChange = (e) => {
    setGalleryFiles(Array.from(e.target.files));
  };

  const submitGallery = () => {
    if (galleryFiles.length > 0) {
      handleGalleryUpload(galleryFiles);
      setGalleryFiles([]); 
    }
  };

  const removeGalleryImage = (index) => {
    const updated = galleryImages.filter((_, i) => i !== index);
    setGalleryImages(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { 
      title, 
      snippet, 
      body, 
      category, 
      image_url: imageUrl, 
      gallery_urls: galleryImages 
    };
    
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${API_BASE_URL}/api/admin/news/${editingId}` : `${API_BASE_URL}/api/admin/news`;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        alert(editingId ? 'Article updated!' : 'Article published!');
        resetForm();
        fetchArticles();
        if (onArticleChanged) onArticleChanged();
      } else {
        alert('Failed to save article.');
      }
    } catch (err) {
      alert('Error connecting to backend.');
    }
  };

  const handleEditClick = (article) => {
    setEditingId(article.id);
    setTitle(article.title);
    setSnippet(article.snippet);
    setBody(article.body);
    setCategory(article.category);
    setImageUrl(article.image_url || '');
    setGalleryImages(Array.isArray(article.gallery_urls) ? article.gallery_urls : []);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this article?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/news/${id}`, { method: 'DELETE' });
      if (res.ok) {
        alert('Article deleted.');
        fetchArticles();
        if (onArticleChanged) onArticleChanged();
      } else {
        alert('Failed to delete.');
      }
    } catch (err) {
      alert('Error connecting.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Admin Header */}
        <div className="bg-gray-900 text-white p-8 rounded-3xl shadow-lg flex justify-between items-center">
          <div>
            <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Secure Control Panel</span>
            <h1 className="text-2xl md:text-3xl font-black mt-1">Admin Publishing & Management</h1>
          </div>
          <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 px-6 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer">
            Logout Portal
          </button>
        </div>

        {/* Publish / Edit Form */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-black text-gray-900 mb-6">{editingId ? 'Edit Announcement' : 'Publish New Announcement'}</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Headline</label>
              <input type="text" value={title} onChange={e => setTitle(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green" placeholder="e.g., ECN Impacts New Solar Laboratories..." />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Category Tag</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green bg-white">
                  <option value="Press Release">Press Release</option>
                  <option value="Impact Story">Impact Story</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Event">Event</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Feature Image Upload</label>
                <div className="flex items-center gap-4">
                  <label className="cursor-pointer px-4 py-2 bg-barecks-green/10 text-barecks-green rounded-xl text-xs font-bold hover:bg-barecks-green/20 transition-colors">
                    Choose file
                    <input type="file" accept="image/*" onChange={e => handleImageUpload(e.target.files[0])} className="hidden" />
                  </label>
                  {imageUrl && <span className="text-xs text-green-600 font-bold truncate max-w-[150px]">✅ Uploaded</span>}
                </div>
                {imageUrl && (
                  <div className="mt-2">
                    <img 
                      src={getFullImageUrl(imageUrl)} 
                      alt="Main image preview" 
                      className="h-20 w-auto object-cover rounded-lg border border-gray-200"
                    />
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Short Summary Snippet</label>
              <textarea rows="2" value={snippet} onChange={e => setSnippet(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green" placeholder="Brief summary for preview cards..."></textarea>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Full Content Body</label>
              <textarea rows="6" value={body} onChange={e => setBody(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green" placeholder="Write full press release details here..."></textarea>
            </div>

            {/* OPTIONAL GALLERY SECTION */}
            <div className="pt-4 border-t border-gray-100">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Optional Gallery (Max 10 Images)</label>
              <div className="flex flex-wrap gap-4 items-end">
                <div className="flex-1 min-w-[200px]">
                   <input type="file" multiple accept="image/*" onChange={handleGalleryFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-barecks-green hover:file:bg-emerald-100" />
                </div>
                <button type="button" onClick={submitGallery} className="px-6 py-2 bg-emerald-100 text-barecks-green font-bold rounded-xl text-sm hover:bg-emerald-200 transition-colors">
                  Upload Gallery
                </button>
              </div>
              
              {/* Display Uploaded Gallery Images */}
              {galleryImages.length > 0 && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {galleryImages.map((url, idx) => (
                    <div key={idx} className="relative group h-24 rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                      <img src={getFullImageUrl(url)} alt="Gallery" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => removeGalleryImage(idx)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button type="submit" className="w-full py-4 bg-barecks-green text-white font-bold rounded-xl text-sm shadow-md hover:bg-emerald-800 transition-all cursor-pointer mt-4">
              {editingId ? 'Update Article Live' : 'Publish Article Live'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="w-full py-3 bg-gray-200 text-gray-700 font-bold rounded-xl text-sm hover:bg-gray-300 transition-all cursor-pointer">
                Cancel Edit
              </button>
            )}
          </form>
        </div>

        {/* Manage Published Articles List */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-black text-gray-900 mb-6">Manage Published Articles</h2>
          {loading ? (
            <p className="text-gray-500 text-center py-4">Loading...</p>
          ) : articles.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No articles published yet.</p>
          ) : (
            <div className="space-y-4">
              {articles.map((item) => (
                <div key={item.id} className="flex flex-wrap sm:flex-nowrap items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    {item.image_url && (
                      <img src={getFullImageUrl(item.image_url)} alt={item.title} className="w-12 h-12 rounded-lg object-cover bg-gray-200 flex-shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-[10px] text-barecks-green font-bold uppercase tracking-wider">{item.category} • {item.created_at}</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{item.title}</p>
                      {item.gallery_urls && item.gallery_urls.length > 0 && (
                        <span className="text-[10px] text-gray-400">📷 {item.gallery_urls.length} gallery images</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => handleEditClick(item)} className="px-4 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-xs font-bold transition-colors cursor-pointer">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="px-4 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold transition-colors cursor-pointer">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}