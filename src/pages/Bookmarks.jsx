import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import BackButton from '../components/BackButton';
import CaseCard from '../components/CaseCard';
import { ALL_CASE_ENTRIES } from '../data/cases';
import { clearAllBookmarks, getBookmarkedIds, toggleCaseBookmark } from '../utils/storage';

export default function Bookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedIds());

  useEffect(() => {
    document.title = "Saved Bookmarks | India's Landmark Cases";
    const sync = () => setBookmarkedIds(getBookmarkedIds());
    window.addEventListener('ilc:bookmarks-changed', sync);
    return () => window.removeEventListener('ilc:bookmarks-changed', sync);
  }, []);

  const bookmarkedCases = bookmarkedIds
    .map((id) => ALL_CASE_ENTRIES.find((c) => c.id === id))
    .filter(Boolean);

  const handleToggleBookmark = (caseId) => {
    toggleCaseBookmark(caseId);
    setBookmarkedIds(getBookmarkedIds());
  };

  const handleClearAll = () => {
    clearAllBookmarks();
    setBookmarkedIds([]);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-page)" }}>
      <section className="bg-navy text-white pt-28 pb-12 border-b border-gold/25">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <BackButton dark fallback="/explore" />
            <Breadcrumbs
              dark
              items={[
                { label: 'Home', to: '/' },
                { label: 'Saved Bookmarks' },
              ]}
            />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold mt-3 mb-2">
            Personal Research Reading List (Local Browser Storage)
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white">
                Saved Landmark Cases
              </h1>
              <p className="text-sm text-white/75 mt-2">
                Cases bookmarked in your browser&apos;s localStorage for quick academic review.
              </p>
            </div>
            {bookmarkedCases.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="btn-secondary shrink-0"
              >
                <Trash2 className="w-4 h-4" />
                Clear All Bookmarks
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="editorial-container">
          {bookmarkedCases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {bookmarkedCases.map((caseItem) => (
                <CaseCard
                  key={caseItem.id}
                  caseItem={caseItem}
                  isBookmarked
                  onToggleBookmark={handleToggleBookmark}
                />
              ))}
            </div>
          ) : (
            <div className="editorial-card border border-navy/10 p-12 text-center shadow-editorial max-w-2xl mx-auto">
              <Bookmark className="w-10 h-10 text-gold-dark mx-auto mb-3" />
              <h2 className="font-serif text-2xl text-navy font-semibold mb-2">
                No Bookmarked Cases Yet
              </h2>
              <p className="text-sm text-[var(--text-muted)] mb-6 leading-relaxed">
                Click the bookmark icon on any case card or inside a judgment detail page to save
                precedents to your local reading list.
              </p>
              <Link to="/explore" className="btn-primary">
                Explore Landmark Cases
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
