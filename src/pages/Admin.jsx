import React, { useState, useEffect } from 'react';

export default function Admin({ onLogout, onArticleChanged }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Press Release');
  const [snippet, setSnippet] = useState('');
  const [body, setBody] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [articles, setArticles] = useState([]);

  const fetchArticles = () => {
    fetch('http://localhost:8080/api/news')
      .then(res => res.json())
      .then(data => setArticles(data || []))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('');
    setIsUploading(true);

    try {
      let imageUrl = '';
      
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);

        const uploadRes = await fetch('http://localhost:8080/api/admin/upload', {
          method: 'POST',
          body: formData,
        });

        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          imageUrl = uploadData.image_url;
        } else {
          setStatusMessage('Failed to upload image.');
          setIsUploading(false);
          return;
        }
      }

      const newArticle = { 
        title, 
        category, 
        snippet, 
        body,
        image_url: imageUrl 
      };

      const res = await fetch('http://localhost:8080/api/admin/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newArticle)
      });

      if (res.ok) {
        setStatusMessage('Article published successfully!');
        setTitle('');
        setSnippet('');
        setBody('');
        setImageFile(null);
        setImagePreview('');
        const fileInput = document.getElementById('image-upload');
        if (fileInput) fileInput.value = '';
        fetchArticles();
        onArticleChanged();
      } else {
        setStatusMessage('Failed to publish article.');
      }
    } catch (error) {
      setStatusMessage('Network error connecting to backend.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this article?")) return;

    fetch(`http://localhost:8080/api/admin/news/${id}`, {
      method: 'DELETE',
    })
    .then(res => {
      if (res.ok) {
        fetchArticles();
        onArticleChanged();
      } else {
        alert("Failed to delete.");
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-28 pb-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
          <div>
            <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">Secure Control Panel</span>
            <h1 className="text-2xl font-black">Admin Publishing & Management</h1>
          </div>
          <button 
            onClick={onLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Logout Portal
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Publish New Announcement</h3>

          {statusMessage && (
            <div className={`mb-6 p-4 rounded-xl text-xs font-bold border ${
              statusMessage.includes('successfully') 
                ? 'bg-emerald-50 text-barecks-green border-emerald-200' 
                : 'bg-red-50 text-red-600 border-red-200'
            }`}>
              {statusMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Headline</label>
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g., ECN Inspects New Solar Laboratories..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Category Tag</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green bg-white"
                >
                  <option value="Press Release">Press Release</option>
                  <option value="Academic">Academic</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Event">Event</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Feature Image Upload</label>
                <input 
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-xs text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-barecks-green hover:file:bg-emerald-100 cursor-pointer"
                />
                {imagePreview && (
                  <div className="mt-2">
                    <img src={imagePreview} alt="Preview" className="h-20 w-auto rounded-lg object-cover" />
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Short Summary Snippet</label>
              <input 
                type="text"
                value={snippet}
                onChange={(e) => setSnippet(e.target.value)}
                required
                placeholder="Brief summary for preview cards..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Full Content Body</label>
              <textarea 
                rows="5"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
                placeholder="Write full press release details here..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-barecks-green"
              ></textarea>
            </div>

            <button 
              type="submit"
              disabled={isUploading}
              className={`w-full py-4 rounded-xl bg-barecks-green text-white font-bold text-sm shadow-lg hover:bg-emerald-800 transition-all cursor-pointer ${
                isUploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isUploading ? 'Publishing...' : 'Publish Article Live'}
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Manage Published Articles</h3>
          {articles.length === 0 ? (
            <p className="text-xs text-gray-500">No articles found in database.</p>
          ) : (
            <div className="space-y-4">
              {articles.map((item) => (
                <div key={item.id} className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {item.image_url && (
                      <img src={item.image_url} alt={item.title} className="h-12 w-12 rounded-lg object-cover" />
                    )}
                    <div>
                      <span className="text-[10px] font-bold text-barecks-green uppercase tracking-widest">{item.category} &bull; {item.created_at}</span>
                      <h4 className="font-bold text-sm text-gray-900">{item.title}</h4>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}