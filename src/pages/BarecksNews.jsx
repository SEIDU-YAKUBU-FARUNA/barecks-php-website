import React, { useEffect, useState } from 'react';
import { ExternalLink, X, ArrowRight } from 'lucide-react';

const MAX_GALLERY_PHOTOS = 9;

export default function BarecksNews({
  refreshKey = 0,
  API_BASE_URL,
  limit = null,
  onViewAll = null,
}) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const isPreview = Boolean(limit);

  useEffect(() => {
    let active = true;
    async function loadNews() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_BASE_URL}/news_app/api.php?route=news`, {
          credentials: 'include',
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load news');
        if (active) setArticles(Array.isArray(data.articles) ? data.articles : []);
      } catch (err) {
        if (active) setError(err.message || 'Could not load BARECKS news.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadNews();
    return () => {
      active = false;
    };
  }, [API_BASE_URL, refreshKey]);

  const displayedArticles = limit ? articles.slice(0, limit) : articles;

  return (
    <div
      className={
        isPreview
          ? 'py-16 max-w-6xl mx-auto px-6 bg-white space-y-10'
          : 'pt-36 pb-20 max-w-6xl mx-auto px-6 min-h-[70vh] bg-white space-y-12'
      }
    >
      <header className="space-y-3">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
          Media &amp; Press
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 leading-tight md:whitespace-nowrap">
          Latest Campus News &amp; ECN Updates
        </h1>
      </header>

      {loading && <p className="text-sm text-slate-500">Loading news articles...</p>}

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
          {error}
        </div>
      )}

      {!loading && !error && displayedArticles.length === 0 && (
        <div className={isPreview ? 'py-10 text-center' : 'py-16 text-center'}>
          <p className="text-base md:text-lg text-slate-600 max-w-md mx-auto leading-relaxed">
            No news articles published yet. Access the admin portal to publish one.
          </p>
        </div>
      )}

      {!loading && !error && displayedArticles.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayedArticles.map((art) => (
              <article
                key={art.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-emerald-700/40 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setSelectedArticle(art)}
                  className="w-full h-52 bg-slate-100 overflow-hidden text-left cursor-pointer"
                >
                  {art.cover_image ? (
                    <img
                      src={art.cover_image}
                      alt={`${art.title} cover`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50">
                      BARECKS Update
                    </div>
                  )}
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                      <span>{art.category}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedArticle(art)}
                      className="text-left text-lg font-black text-slate-950 hover:text-emerald-800 transition-colors cursor-pointer"
                    >
                      {art.title}
                    </button>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {art.summary || art.content}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(art)}
                    className="w-full py-2.5 rounded-xl bg-emerald-900 text-white text-xs font-bold hover:bg-emerald-800 transition-colors cursor-pointer"
                  >
                    View
                  </button>
                </div>
              </article>
            ))}
          </div>

          {isPreview && onViewAll && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={onViewAll}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-emerald-950 transition-colors cursor-pointer"
              >
                View All News <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}

      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {selectedArticle.category}
                </span>
                <h2 className="text-2xl font-black text-slate-950">{selectedArticle.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedArticle.cover_image && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                  Cover Photo
                </span>
                <img
                  src={selectedArticle.cover_image}
                  alt={`${selectedArticle.title} cover`}
                  className="w-full h-64 object-cover rounded-xl"
                />
              </div>
            )}

            <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
              {selectedArticle.content}
            </p>

            {selectedArticle.gallery?.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Event Photos
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedArticle.gallery.slice(0, MAX_GALLERY_PHOTOS).map((img) => (
                    <figure key={img.id} className="rounded-xl overflow-hidden border border-slate-200">
                      <img
                        src={img.image_path}
                        alt={img.caption || selectedArticle.title}
                        className="w-full h-32 object-cover"
                      />
                      {img.caption && (
                        <figcaption className="p-2 text-[11px] text-slate-600 bg-slate-50">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {(selectedArticle.external_url || selectedArticle.links?.length > 0) && (
              <div className="flex flex-wrap gap-2 pt-2">
                {selectedArticle.external_url && (
                  <a
                    href={selectedArticle.external_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-900 text-xs font-bold"
                  >
                    Official Link <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {selectedArticle.links?.map((lnk, i) => (
                  <a
                    key={i}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold"
                  >
                    {lnk.label} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}