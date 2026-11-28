import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Landmark } from 'lucide-react';
import { escapeRegExp } from '../utils/normalizeSearch';

export function HighlightText({ text = '', query = '' }) {
  const str = String(text || '');
  const trimmed = String(query || '').trim();
  if (!trimmed || !str) return <>{str}</>;

  // Highlight either full query or individual meaningful tokens (>=3 chars)
  const parts = trimmed
    .split(/\s+/)
    .filter((w) => w.length >= 2)
    .map(escapeRegExp);

  if (parts.length === 0) return <>{str}</>;

  const splitPattern = new RegExp(`(${escapeRegExp(trimmed)}|${parts.join('|')})`, 'gi');
  const testPattern = new RegExp(`^(?:${escapeRegExp(trimmed)}|${parts.join('|')})$`, 'i');
  const segments = str.split(splitPattern);

  return (
    <>
      {segments.map((seg, idx) =>
        testPattern.test(seg) ? (
          <mark key={idx} className="bg-gold/30 text-navy px-0.5 font-medium">
            {seg}
          </mark>
        ) : (
          <React.Fragment key={idx}>{seg}</React.Fragment>
        )
      )}
    </>
  );
}

export default function CaseCard({
  caseItem,
  highlightQuery = '',
  isBookmarked = false,
  onToggleBookmark,
  showMatchedFields = false,
}) {
  const isForeign =
    caseItem.origin &&
    !caseItem.origin.toLowerCase().includes('indian');

  return (
    <article className="editorial-card p-6 sm:p-7 flex flex-col justify-between group">
      {/* Premium left-border accent */}
      <div className="absolute left-0 top-6 bottom-6 w-0.5 bg-gradient-to-b from-gold via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div>
        {/* Top Metadata Row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] bg-navy text-gold">
              {caseItem.year}
            </span>
            <span className="px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.1em] border" style={{ backgroundColor: "var(--bg-inset)", color: "var(--text-primary)", borderColor: "var(--border-soft)" }}>
              {caseItem.subject}
            </span>
            {isForeign && (
              <span className="px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] bg-amber-50 text-amber-900 border border-amber-200">
                {caseItem.origin}
              </span>
            )}
          </div>

          {onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(caseItem.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark case'}
              title={isBookmarked ? 'Saved in Bookmarks' : 'Save to Bookmarks'}
              className={`p-1.5 border transition-colors ${
                isBookmarked
                  ? 'border-gold bg-gold/15 text-gold-dark'
                  : 'border-navy/15 text-charcoal/45 hover:text-navy hover:border-navy/40'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>

        {/* Case Title */}
        <h3 className="font-serif text-xl sm:text-[22px] font-semibold leading-snug mb-2 group-hover:text-gold-dark transition-colors" style={{ color: "var(--text-primary)" }}>
          <Link to={`/cases/${caseItem.slug}`}>
            <HighlightText text={caseItem.title} query={highlightQuery} />
          </Link>
        </h3>

        {/* Court & Citation */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-secondary mb-3">
          <span className="inline-flex items-center gap-1">
            <Landmark className="w-3.5 h-3.5 text-gold-dark" />
            {caseItem.court}
          </span>
          {caseItem.citation && (
            <span className="text-charcoal/65 font-medium">
              • <HighlightText text={caseItem.citation} query={highlightQuery} />
            </span>
          )}
        </div>

        {/* Summary */}
        <p className="text-sm text-[var(--text-primary)]/80 leading-relaxed line-clamp-3 mb-4">
          <HighlightText text={caseItem.summary} query={highlightQuery} />
        </p>

        {/* Constitutional Articles & Legal Keywords */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(caseItem.constitutionalArticles || []).slice(0, 3).map((art) => (
            <Link
              key={art}
              to={`/search?q=${encodeURIComponent(art)}`}
              className="px-2 py-0.5 text-[11px] font-semibold bg-navy/5 text-navy border border-navy/15 hover:border-gold hover:bg-gold/15 transition-colors"
            >
              {art}
            </Link>
          ))}
          {(caseItem.legalKeywords || []).slice(0, 2).map((kw) => (
            <span
              key={kw}
              className="px-2 py-0.5 text-[11px] bg-ivory text-[var(--text-muted)] border border-navy/10"
            >
              {kw}
            </span>
          ))}
        </div>

        {showMatchedFields && caseItem._matchedFields && caseItem._matchedFields.length > 0 && (
          <p className="text-[11px] text-gold-dark mb-3">
            Matched in: {caseItem._matchedFields.slice(0, 4).join(', ')}
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-navy/10 flex items-center justify-between">
        <Link
          to={`/cases/${caseItem.slug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-navy hover:text-gold-dark transition-colors"
        >
          <span>Read Case</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>

        {caseItem.crossListedSubjects && caseItem.crossListedSubjects.length > 1 && (
          <span className="text-[11px] text-slate-secondary">
            +{caseItem.crossListedSubjects.length - 1} related subject
          </span>
        )}
      </div>
    </article>
  );
}
