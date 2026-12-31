import React, { useCallback, useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Image as ImageIcon,
  Link as LinkIcon,
  X,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';

const MAX_COVER_PHOTOS = 1;
const MAX_GALLERY_PHOTOS = 9;
const MAX_TOTAL_PHOTOS = MAX_COVER_PHOTOS + MAX_GALLERY_PHOTOS;

const EMPTY_FORM = {
  title: '',
  summary: '',
  content: '',
  category: 'ECN Update',
  external_url: '',
  status: 'published',
  links: [{ label: '', url: '' }],
  coverFile: null,
  existingCoverUrl: '',
  galleryFiles: [],
  galleryCaptions: [],
  existingGallery: [],
};

async function parseJsonSafe(res) {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { error: `Unexpected server response (HTTP ${res.status}).` };
  }
}

export default function Admin({ onLogout, onArticleChanged, API_BASE_URL }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [fileInputKey, setFileInputKey] = useState(0);

  const getToken = () => localStorage.getItem('barecks_token') || '';

  const authHeaders = () => {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const handleUnauthorized = useCallback(
    (res) => {
      if (res.status === 401) {
        localStorage.removeItem('barecks_token');
        setError('Session expired. Please log in again.');
        if (onLogout) onLogout();
        return true;
      }
      return false;
    },
    [onLogout]
  );

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE_URL}/news_app/api.php?route=news&include_drafts=1`, {
        credentials: 'include',
        headers: authHeaders(),
      });
      if (handleUnauthorized(res)) return;
      const data = await parseJsonSafe(res);
      if (!res.ok) throw new Error(data.error || 'Failed to load news');
      setArticles(Array.isArray(data.articles) ? data.articles : []);
    } catch (err) {
      setError(err.message || 'Could not load articles.');
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL, handleUnauthorized]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFileInputKey((k) => k + 1);
  };

  const startEdit = (article) => {
    setEditingId(article.id);
    setNotice('');
    setError('');
    setFileInputKey((k) => k + 1);
    setForm({
      title: article.title || '',
      summary: article.summary || '',
      content: article.content || '',
      category: article.category || 'ECN Update',
      external_url: article.external_url || '',
      status: article.status || 'published',
      links:
        Array.isArray(article.links) && article.links.length > 0
          ? article.links.map((l) => ({ label: l.label || '', url: l.url || '' }))
          : [{ label: '', url: '' }],
      coverFile: null,
      existingCoverUrl: article.cover_image || '',
      galleryFiles: [],
      galleryCaptions: [],
      existingGallery: Array.isArray(article.gallery)
        ? article.gallery.slice(0, MAX_GALLERY_PHOTOS)
        : [],
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addLinkRow = () => {
    setForm((prev) => ({
      ...prev,
      links: [...prev.links, { label: '', url: '' }],
    }));
  };

  const updateLinkRow = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.links];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, links: next };
    });
  };

  const removeLinkRow = (index) => {
    setForm((prev) => {
      const next = prev.links.filter((_, i) => i !== index);
      return { ...prev, links: next.length ? next : [{ label: '', url: '' }] };
    });
  };

  const handleGallerySelect = (e) => {
    const selected = Array.from(e.target.files || []);
    const remaining = Math.max(0, MAX_GALLERY_PHOTOS - form.existingGallery.length);

    if (selected.length > remaining) {
      setError(
        `Gallery limit is ${MAX_GALLERY_PHOTOS} photos (plus ${MAX_COVER_PHOTOS} cover photo = ${MAX_TOTAL_PHOTOS} max). You can add up to ${remaining} more.`
      );
    } else {
      setError('');
    }

    const files = selected.slice(0, remaining);
    setForm((prev) => ({
      ...prev,
      galleryFiles: files,
      galleryCaptions: files.map((_, i) => prev.galleryCaptions[i] || ''),
    }));
  };

  const updateGalleryCaption = (index, value) => {
    setForm((prev) => {
      const captions = [...prev.galleryCaptions];
      captions[index] = value;
      return { ...prev, galleryCaptions: captions };
    });
  };

  const handleDeleteGalleryImage = async (galleryId) => {
    setError('');
    setNotice('');
    try {
      const res = await fetch(`${API_BASE_URL}/news_app/api.php?route=news/gallery&id=${galleryId}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: authHeaders(),
      });
      if (handleUnauthorized(res)) return;
      const data = await parseJsonSafe(res);
      if (!res.ok) throw new Error(data.error || 'Failed to delete gallery photo');

      setForm((prev) => ({
        ...prev,
        existingGallery: prev.existingGallery.filter((g) => g.id !== galleryId),
      }));
      setNotice('Gallery photo removed.');
      await fetchArticles();
      if (onArticleChanged) onArticleChanged();
    } catch (err) {
      setError(err.message || 'Could not remove gallery photo.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (!form.title.trim() || !form.content.trim()) {
      setError('Title and content are required.');
      return;
    }

    if (form.existingGallery.length + form.galleryFiles.length > MAX_GALLERY_PHOTOS) {
      setError(
        `Gallery limit is ${MAX_GALLERY_PHOTOS} photos (plus ${MAX_COVER_PHOTOS} cover photo = ${MAX_TOTAL_PHOTOS} max).`
      );
      return;
    }

    const cleanedLinks = form.links
      .map((l) => ({ label: l.label.trim(), url: l.url.trim() }))
      .filter((l) => l.label && l.url);

    const fd = new FormData();
    fd.append('title', form.title.trim());
    fd.append('summary', form.summary.trim());
    fd.append('content', form.content.trim());
    fd.append('category', form.category.trim() || 'ECN Update');
    fd.append('external_url', form.external_url.trim());
    fd.append('status', form.status);
    fd.append('links', JSON.stringify(cleanedLinks));

    if (form.coverFile) {
      fd.append('cover_image', form.coverFile);
    }

    form.galleryFiles.forEach((file, idx) => {
      fd.append('gallery[]', file);
      fd.append('gallery_captions[]', (form.galleryCaptions[idx] || '').trim());
    });

    const endpoint = editingId
      ? `${API_BASE_URL}/news_app/api.php?route=news&id=${editingId}`
      : `${API_BASE_URL}/news_app/api.php?route=news`;

    setSaving(true);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(),
        body: fd,
      });
      if (handleUnauthorized(res)) return;
      const data = await parseJsonSafe(res);
      if (!res.ok) throw new Error(data.error || 'Failed to save article');

      setNotice(editingId ? 'News article updated.' : 'News article published.');
      resetForm();
      await fetchArticles();
      if (onArticleChanged) onArticleChanged();
    } catch (err) {
      setError(err.message || 'Error saving article.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteArticle = async (id) => {
    if (!window.confirm('Delete this news article and its gallery?')) return;
    setError('');
    setNotice('');
    try {
      const res = await fetch(`${API_BASE_URL}/news_app/api.php?route=news&id=${id}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: authHeaders(),
      });
      if (handleUnauthorized(res)) return;
      const data = await parseJsonSafe(res);
      if (!res.ok) throw new Error(data.error || 'Failed to delete article');

      if (editingId === id) resetForm();
      setNotice('Article deleted.');
      await fetchArticles();
      if (onArticleChanged) onArticleChanged();
    } catch (err) {
      setError(err.message || 'Could not delete article.');
    }
  };

  const handleLogoutClick = () => {
    localStorage.removeItem('barecks_token');
    if (onLogout) onLogout();
  };

  const galleryCountInForm = form.existingGallery.length + form.galleryFiles.length;
  const coverCountInForm = form.coverFile || form.existingCoverUrl ? 1 : 0;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-emerald-950 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow">
        <div>
          <span className="text-barecks-gold text-xs font-bold uppercase tracking-widest">
            BARECKS & ECN CMS
          </span>
          <h1 className="text-xl font-black">News & Gallery Admin Dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchArticles}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
          <button
            type="button"
            onClick={handleLogoutClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
            {error}
          </div>
        )}
        {notice && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold">
            {notice}
          </div>
        )}

        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-black text-emerald-950 flex items-center gap-2">
              {editingId ? <Pencil className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              {editingId ? `Edit News Article #${editingId}` : 'Publish New ECN News Article'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setNotice('');
                  resetForm();
                }}
                className="text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., ECN Commissions Green Hydrogen Pilot Lab"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="ECN Update, Commissioning, Research"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                  Primary External Link (Optional)
                </label>
                <input
                  type="url"
                  value={form.external_url}
                  onChange={(e) => setForm({ ...form, external_url: e.target.value })}
                  placeholder="https://energy.gov.ng/..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Short Summary
              </label>
              <textarea
                rows={2}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                placeholder="Brief summary shown on cards and shared with the AI chatbot..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                Full Content *
              </label>
              <textarea
                rows={6}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Write the full news report..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 space-y-2">
                <label className="flex items-center gap-2 text-xs font-bold uppercase text-gray-700">
                  <ImageIcon className="w-4 h-4 text-barecks-green" />
                  Cover Photo ({coverCountInForm} / {MAX_COVER_PHOTOS} — JPG, PNG, WEBP)
                </label>
                <input
                  key={`cover-${fileInputKey}`}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) =>
                    setForm({ ...form, coverFile: e.target.files?.[0] || null })
                  }
                  className="block w-full text-xs text-gray-600"
                />
                {form.existingCoverUrl && !form.coverFile && (
                  <p className="text-[11px] text-gray-500">
                    Current cover photo will be kept unless you choose a replacement.
                  </p>
                )}
              </div>

              <div className="p-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 space-y-2">
                <label className="flex items-center gap-2 text-xs font-bold uppercase text-gray-700">
                  <ImageIcon className="w-4 h-4 text-barecks-green" />
                  Event Gallery Photos ({galleryCountInForm} / {MAX_GALLERY_PHOTOS} • {MAX_TOTAL_PHOTOS} max w/ cover)
                </label>
                <input
                  key={`gallery-${fileInputKey}`}
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleGallerySelect}
                  className="block w-full text-xs text-gray-600"
                />
              </div>
            </div>

            {form.galleryFiles.length > 0 && (
              <div className="space-y-2 bg-emerald-50/60 p-4 rounded-xl border border-emerald-100">
                <p className="text-xs font-bold uppercase text-emerald-900">
                  New Gallery Captions ({form.galleryFiles.length})
                </p>
                {form.galleryFiles.map((file, idx) => (
                  <div key={`${file.name}-${idx}`} className="flex flex-col sm:flex-row gap-2 items-center">
                    <span className="text-xs text-gray-700 font-medium truncate sm:w-48">
                      {file.name}
                    </span>
                    <input
                      type="text"
                      value={form.galleryCaptions[idx] || ''}
                      onChange={(e) => updateGalleryCaption(idx, e.target.value)}
                      placeholder="Optional caption..."
                      className="flex-1 w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                    />
                  </div>
                ))}
              </div>
            )}

            {editingId && form.existingGallery.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase text-gray-700">
                  Existing Gallery Photos (Click X to Delete)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {form.existingGallery.map((img) => (
                    <div
                      key={img.id}
                      className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-100"
                    >
                      <img
                        src={img.image_path}
                        alt={img.caption || 'Gallery item'}
                        className="w-full h-28 object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleDeleteGalleryImage(img.id)}
                        title="Delete photo"
                        className="absolute top-1.5 right-1.5 p-1 rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      {img.caption && (
                        <p className="p-1.5 text-[10px] text-gray-700 truncate bg-white">
                          {img.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase text-gray-700">
                  <LinkIcon className="w-4 h-4 text-barecks-green" /> Additional Reference Links
                </label>
                <button
                  type="button"
                  onClick={addLinkRow}
                  className="text-xs font-bold text-barecks-green hover:underline cursor-pointer"
                >
                  + Add Link
                </button>
              </div>
              {form.links.map((lnk, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <input
                    type="text"
                    value={lnk.label}
                    onChange={(e) => updateLinkRow(idx, 'label', e.target.value)}
                    placeholder="Link label (e.g., Official Press Release)"
                    className="sm:col-span-5 px-3 py-2 rounded-xl border border-gray-200 text-xs"
                  />
                  <input
                    type="url"
                    value={lnk.url}
                    onChange={(e) => updateLinkRow(idx, 'url', e.target.value)}
                    placeholder="https://..."
                    className="sm:col-span-6 px-3 py-2 rounded-xl border border-gray-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => removeLinkRow(idx)}
                    className="sm:col-span-1 px-3 py-2 rounded-xl border border-gray-200 text-gray-600 hover:text-red-600 text-xs font-bold cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-barecks-green hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-sm cursor-pointer"
            >
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update News Article'
                  : 'Publish News Article'}
            </button>
          </form>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-black text-emerald-950">
            Published & Draft Articles ({articles.length})
          </h2>

          {loading ? (
            <p className="text-sm text-gray-500">Loading articles...</p>
          ) : articles.length === 0 ? (
            <p className="text-sm text-gray-500">No news articles yet.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {articles.map((art) => {
                const galleryCount = Math.min(art.gallery?.length || 0, MAX_GALLERY_PHOTOS);
                const totalCount = (art.cover_image ? 1 : 0) + galleryCount;

                return (
                  <div
                    key={art.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      {art.cover_image ? (
                        <img
                          src={art.cover_image}
                          alt={art.title}
                          className="w-20 h-16 rounded-xl object-cover shrink-0 border border-gray-200"
                        />
                      ) : (
                        <div className="w-20 h-16 rounded-xl bg-gray-100 shrink-0 flex items-center justify-center text-xs text-gray-400">
                          No Cover
                        </div>
                      )}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              art.status === 'published'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {art.status}
                          </span>
                          <span className="text-[11px] font-semibold text-gray-500">
                            {art.category} • {art.cover_image ? '1 cover' : '0 cover'} + {galleryCount}/{MAX_GALLERY_PHOTOS} gallery ({totalCount}/{MAX_TOTAL_PHOTOS} total) •{' '}
                            {art.links?.length || 0} links
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-900">{art.title}</h3>
                        {art.external_url && (
                          <a
                            href={art.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-barecks-green hover:underline"
                          >
                            External link <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEdit(art)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-bold cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(art.id)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}