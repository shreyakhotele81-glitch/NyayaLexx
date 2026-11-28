import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Gavel,
  Landmark,
  Printer,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import Timeline from './Timeline';
import Breadcrumbs from './Breadcrumbs';
import BackButton from './BackButton';
import { getSubjectByName } from '../data/subjects';

export default function CaseDetail({
  caseItem,
  relatedCases = [],
  isBookmarked = false,
  onToggleBookmark,
}) {
  const [copied, setCopied] = useState(false);
  const subjectObj = getSubjectByName(caseItem.subject);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const isForeign =
    caseItem.origin &&
    !caseItem.origin.toLowerCase().includes('indian');

  const hasArguments =
    (caseItem.petitionerArguments && caseItem.petitionerArguments.length > 0) ||
    (caseItem.respondentArguments && caseItem.respondentArguments.length > 0);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-page)' }}>
      {/* Case Header */}
      <section className="bg-navy text-white pt-28 pb-12 border-b border-gold/25">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <BackButton dark fallback={subjectObj ? `/subjects/${subjectObj.slug}` : '/explore'} />
            <Breadcrumbs
              dark
              items={[
                { label: 'Home', to: '/' },
                { label: 'Subjects', to: '/subjects' },
                ...(subjectObj
                  ? [{ label: subjectObj.shortName || subjectObj.name, to: `/subjects/${subjectObj.slug}` }]
                  : []),
                { label: caseItem.title },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 mt-3 mb-4">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] bg-gold text-navy">
              {caseItem.year}
            </span>
            {subjectObj && (
              <Link
                to={`/subjects/${subjectObj.slug}`}
                className="px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] bg-white/10 text-gold-light border border-gold/30 hover:bg-gold/20 transition-colors"
              >
                {caseItem.subject}
              </Link>
            )}
            {isForeign && (
              <span className="px-3 py-1 text-xs font-medium uppercase tracking-[0.1em] bg-amber-900/50 text-amber-200 border border-amber-400/40">
                {caseItem.origin}
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-tight max-w-4xl">
            {caseItem.title}
          </h1>

          {/* Clean Metadata Row */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-6 pt-5 border-t border-white/15 text-sm">
            {caseItem.court && (
              <div className="flex items-center gap-2 text-white/90">
                <Landmark className="w-4 h-4 text-gold shrink-0" />
                <span>{caseItem.court}</span>
              </div>
            )}
            {caseItem.citation && (
              <div className="flex items-center gap-2 text-white/90">
                <BookOpen className="w-4 h-4 text-gold shrink-0" />
                <span>{caseItem.citation}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-white/90">
              <Calendar className="w-4 h-4 text-gold shrink-0" />
              <span>{caseItem.date || caseItem.year}</span>
            </div>
            {caseItem.judges && caseItem.judges.length > 0 && (
              <div className="flex items-center gap-2 text-white/90">
                <Gavel className="w-4 h-4 text-gold shrink-0" />
                <span>{caseItem.judges.join(', ')}</span>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3 mt-7 no-print">
            <button
              type="button"
              onClick={() => onToggleBookmark && onToggleBookmark(caseItem.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors ${
                isBookmarked
                  ? 'bg-gold text-navy border-gold'
                  : 'border-gold/50 text-white hover:bg-gold/15'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border border-white/25 text-white hover:border-gold hover:text-gold transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Link'}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] border border-white/25 text-white hover:border-gold hover:text-gold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>
        </div>
      </section>

      {/* Simplified Single-Document Body + Clean Sidebar */}
      <div className="editorial-container py-10 sm:py-14 print-full-width">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Primary Reading Column (8 cols) */}
          <article className="lg:col-span-8 editorial-card border border-navy/10 p-7 sm:p-10 shadow-editorial space-y-8">
            {/* Summary */}
            {caseItem.summary && (
              <section>
                <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold mb-3">
                  Overview
                </h2>
                <p className="text-base text-charcoal/85 leading-relaxed">
                  {caseItem.summary}
                </p>
              </section>
            )}

            {/* Facts & Background */}
            {caseItem.background && (
              <section className="pt-7 border-t border-navy/10">
                <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold mb-3">
                  Facts &amp; Background
                </h2>
                <p className="text-base text-charcoal/85 leading-relaxed">
                  {caseItem.background}
                </p>
              </section>
            )}

            {/* Key Legal Issues */}
            {caseItem.legalIssues && caseItem.legalIssues.length > 0 && (
              <section className="pt-7 border-t border-navy/10">
                <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold mb-3">
                  Principal Legal Issues
                </h2>
                <ul className="space-y-2.5">
                  {caseItem.legalIssues.map((issue, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-charcoal/85">
                      <span className="font-serif font-semibold text-gold-dark mt-0.5">
                        {idx + 1}.
                      </span>
                      <span className="leading-relaxed">{issue}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Arguments Presented (only if present) */}
            {hasArguments && (
              <section className="pt-7 border-t border-navy/10">
                <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold mb-4">
                  Arguments Presented
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {caseItem.petitionerArguments && caseItem.petitionerArguments.length > 0 && (
                    <div className="bg-ivory/70 border border-navy/10 p-5">
                      <h3 className="font-serif text-base text-navy font-semibold mb-2.5 pb-2 border-b border-gold/40">
                        Petitioner / Appellant
                      </h3>
                      <ul className="space-y-2 text-sm text-charcoal/85 leading-relaxed">
                        {caseItem.petitionerArguments.map((arg, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-gold-dark font-bold">•</span>
                            <span>{arg}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {caseItem.respondentArguments && caseItem.respondentArguments.length > 0 && (
                    <div className="bg-ivory/70 border border-navy/10 p-5">
                      <h3 className="font-serif text-base text-navy font-semibold mb-2.5 pb-2 border-b border-gold/40">
                        Respondent / Defence
                      </h3>
                      <ul className="space-y-2 text-sm text-charcoal/85 leading-relaxed">
                        {caseItem.respondentArguments.map((arg, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-gold-dark font-bold">•</span>
                            <span>{arg}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Judgment & Ratio Decidendi */}
            {caseItem.judgment && (
              <section className="bg-navy text-white border-l-4 border-gold p-6 sm:p-7">
                <h2 className="font-serif text-xl sm:text-2xl text-white font-semibold mb-3 flex items-center gap-2.5">
                  <Scale className="w-5 h-5 text-gold shrink-0" />
                  Decision &amp; Ratio Decidendi
                </h2>
                <p className="text-base text-white/90 leading-relaxed">
                  {caseItem.judgment}
                </p>
              </section>
            )}

            {/* Legal Principles Established */}
            {caseItem.legalPrinciples && caseItem.legalPrinciples.length > 0 && (
              <section className="pt-7 border-t border-navy/10">
                <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold mb-3">
                  Key Principles Established
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {caseItem.legalPrinciples.map((prin, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 bg-ivory border-l-2 border-gold"
                    >
                      <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-navy leading-snug">{prin}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Significance & Subsequent Position */}
            {(caseItem.constitutionalImpact || caseItem.longTermImpact) && (
              <section className="pt-7 border-t border-navy/10 space-y-4">
                <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold">
                  Significance &amp; Subsequent Position
                </h2>
                {caseItem.constitutionalImpact && (
                  <p className="text-base text-charcoal/85 leading-relaxed">
                    {caseItem.constitutionalImpact}
                  </p>
                )}
                {caseItem.longTermImpact && caseItem.longTermImpact !== caseItem.constitutionalImpact && (
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {caseItem.longTermImpact}
                  </p>
                )}
              </section>
            )}

            {/* Timeline (only if present) */}
            {caseItem.timeline && caseItem.timeline.length > 0 && (
              <section className="pt-7 border-t border-navy/10">
                <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold mb-4">
                  Timeline
                </h2>
                <Timeline events={caseItem.timeline} />
              </section>
            )}
          </article>

          {/* Right Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Provisions & Keywords */}
            <section className="editorial-card border border-navy/10 p-6 shadow-editorial space-y-5">
              <h2 className="font-serif text-xl text-navy font-semibold">
                Relevant Provisions
              </h2>

              {caseItem.constitutionalArticles && caseItem.constitutionalArticles.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 mb-2">
                    Constitutional Articles
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {caseItem.constitutionalArticles.map((art) => (
                      <Link
                        key={art}
                        to={`/search?q=${encodeURIComponent(art)}`}
                        className="px-2.5 py-1 text-xs font-semibold bg-navy text-gold hover:bg-gold hover:text-navy transition-colors"
                      >
                        {art}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {caseItem.statutes && caseItem.statutes.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 mb-2">
                    Statutes &amp; Sections
                  </h3>
                  <div className="space-y-2.5">
                    {caseItem.statutes.map((st, idx) => (
                      <div key={idx} className="bg-ivory p-3 border border-navy/10">
                        <p className="text-xs font-semibold text-navy mb-1.5">{st.name}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {(st.provisions || []).map((prov) => (
                            <Link
                              key={prov}
                              to={`/search?q=${encodeURIComponent(prov)}`}
                              className="px-2 py-0.5 text-[11px] bg-white border border-navy/15 text-charcoal/85 hover:border-gold hover:text-navy transition-colors"
                            >
                              {prov}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {caseItem.legalKeywords && caseItem.legalKeywords.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 mb-2">
                    Keywords
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {caseItem.legalKeywords.map((kw) => (
                      <Link
                        key={kw}
                        to={`/search?q=${encodeURIComponent(kw)}`}
                        className="px-2.5 py-1 text-[11px] bg-ivory border border-navy/10 text-[var(--text-muted)] hover:border-gold hover:text-navy transition-colors"
                      >
                        {kw}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* References & Sources */}
            {caseItem.sources && caseItem.sources.length > 0 && (
              <section className="editorial-card border border-navy/10 p-6 shadow-editorial">
                <h2 className="font-serif text-xl text-navy font-semibold mb-3">
                  References
                </h2>
                <ul className="space-y-2 text-sm">
                  {caseItem.sources.map((src, idx) => (
                    <li key={idx}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-navy hover:text-gold-dark transition-colors font-medium"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-gold-dark" />
                        <span>{src.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Related Cases */}
            {relatedCases.length > 0 && (
              <section className="editorial-card border border-navy/10 p-6 shadow-editorial no-print">
                <h2 className="font-serif text-xl text-navy font-semibold mb-3">
                  Related Cases
                </h2>
                <div className="space-y-2.5">
                  {relatedCases.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/cases/${rel.slug}`}
                      className="block p-3 bg-ivory/75 border border-navy/10 hover:border-gold transition-colors group"
                    >
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em] text-gold-dark font-semibold mb-1">
                        <span>{rel.subject}</span>
                        <span>{rel.year}</span>
                      </div>
                      <p className="font-serif text-sm font-semibold text-navy group-hover:text-gold-dark transition-colors flex items-center justify-between gap-2">
                        <span>{rel.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Quick Navigation */}
            <div className="flex flex-col gap-2.5 no-print">
              {subjectObj && (
                <Link to={`/subjects/${subjectObj.slug}`} className="btn-outline-navy w-full">
                  <ArrowLeft className="w-4 h-4" />
                  All {subjectObj.shortName} Cases
                </Link>
              )}
              <Link to="/explore" className="btn-outline-navy w-full">
                <ArrowLeft className="w-4 h-4" />
                Explore All Cases
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
