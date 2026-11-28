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

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-page)" }}>
      {/* A. Case Header (Deep Navy Editorial Header) */}
      <section className="bg-navy text-white pt-28 pb-14 border-b border-gold/25">
        <div className="editorial-container">
          <Breadcrumbs
            dark
            items={[
              { label: 'Home', to: '/' },
              { label: 'Explore Cases', to: '/explore' },
              ...(subjectObj
                ? [{ label: subjectObj.name, to: `/subjects/${subjectObj.slug}` }]
                : []),
              { label: caseItem.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5 mt-4 mb-4">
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

          {/* Structured Header Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8 pt-6 border-t border-white/15 text-sm">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-gold mb-1 flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5" /> Court / Forum
              </p>
              <p className="text-white/90 font-medium">{caseItem.court || 'Information to be added.'}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-gold mb-1 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Citation
              </p>
              <p className="text-white/90 font-medium">
                {caseItem.citation || 'Information to be added.'}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-gold mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Judgment Date
              </p>
              <p className="text-white/90 font-medium">
                {caseItem.date || `Year: ${caseItem.year} (Exact date: Information to be added.)`}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-gold mb-1 flex items-center gap-1.5">
                <Gavel className="w-3.5 h-3.5" /> Bench / Judges
              </p>
              <p className="text-white/90 font-medium">
                {caseItem.judges && caseItem.judges.length > 0
                  ? caseItem.judges.join(', ')
                  : 'Information to be added.'}
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3 mt-8 no-print">
            <button
              type="button"
              onClick={() => onToggleBookmark && onToggleBookmark(caseItem.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] border transition-colors ${
                isBookmarked
                  ? 'bg-gold text-navy border-gold'
                  : 'border-gold/50 text-white hover:bg-gold/15'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
              {isBookmarked ? 'Bookmarked' : 'Bookmark Case'}
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] border border-white/25 text-white hover:border-gold hover:text-gold transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Link Copied' : 'Copy Case Link'}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] border border-white/25 text-white hover:border-gold hover:text-gold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Case Details
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="editorial-container py-12 sm:py-16 print-full-width">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Primary Research Column (8 cols) */}
          <div className="lg:col-span-8 space-y-10">
            {/* B. Case Overview */}
            <section className="editorial-card border border-navy/10 p-7 sm:p-8 shadow-editorial">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Section I · Case Overview
              </p>
              <h2 className="font-serif text-2xl text-navy font-semibold mb-4">
                Executive Summary
              </h2>
              <p className="text-base text-charcoal/85 leading-relaxed">
                {caseItem.summary || 'Information to be added.'}
              </p>
            </section>

            {/* C. Background & Facts */}
            <section className="editorial-card border border-navy/10 p-7 sm:p-8 shadow-editorial">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Section II · Factual Matrix
              </p>
              <h2 className="font-serif text-2xl text-navy font-semibold mb-4">
                Background &amp; Facts
              </h2>
              <p className="text-base text-charcoal/85 leading-relaxed">
                {caseItem.background || 'Information to be added.'}
              </p>
            </section>

            {/* D. Key Legal Issues */}
            <section className="editorial-card border border-navy/10 p-7 sm:p-8 shadow-editorial">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Section III · Questions Framed
              </p>
              <h2 className="font-serif text-2xl text-navy font-semibold mb-4">
                Key Legal Issues
              </h2>
              {caseItem.legalIssues && caseItem.legalIssues.length > 0 ? (
                <ul className="space-y-3">
                  {caseItem.legalIssues.map((issue, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-charcoal/85">
                      <span className="font-serif font-semibold text-gold-dark mt-0.5">
                        {idx + 1}.
                      </span>
                      <span className="leading-relaxed">{issue}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-charcoal/65 italic">Information to be added.</p>
              )}
            </section>

            {/* E. Arguments Presented */}
            <section className="editorial-card border border-navy/10 p-7 sm:p-8 shadow-editorial">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Section IV · Submissions
              </p>
              <h2 className="font-serif text-2xl text-navy font-semibold mb-5">
                Arguments Presented
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-ivory/70 border border-navy/10 p-5">
                  <h3 className="font-serif text-lg text-navy font-semibold mb-3 pb-2 border-b border-gold/40">
                    Petitioner / Appellant
                  </h3>
                  {caseItem.petitionerArguments && caseItem.petitionerArguments.length > 0 ? (
                    <ul className="space-y-2.5 text-sm text-charcoal/85 leading-relaxed">
                      {caseItem.petitionerArguments.map((arg, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-gold-dark font-bold">•</span>
                          <span>{arg}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-charcoal/65 italic">Information to be added.</p>
                  )}
                </div>

                <div className="bg-ivory/70 border border-navy/10 p-5">
                  <h3 className="font-serif text-lg text-navy font-semibold mb-3 pb-2 border-b border-gold/40">
                    Respondent / Defence
                  </h3>
                  {caseItem.respondentArguments && caseItem.respondentArguments.length > 0 ? (
                    <ul className="space-y-2.5 text-sm text-charcoal/85 leading-relaxed">
                      {caseItem.respondentArguments.map((arg, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-gold-dark font-bold">•</span>
                          <span>{arg}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-charcoal/65 italic">Information to be added.</p>
                  )}
                </div>
              </div>
            </section>

            {/* F. Judgment & Verdict */}
            <section className="bg-navy text-white border border-gold/30 p-7 sm:p-8 shadow-editorial">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold mb-1">
                Section V · Decision &amp; Ratio Decidendi
              </p>
              <h2 className="font-serif text-2xl text-white font-semibold mb-4 flex items-center gap-2.5">
                <Scale className="w-6 h-6 text-gold" />
                Judgment &amp; Verdict
              </h2>
              <p className="text-base text-white/90 leading-relaxed">
                {caseItem.judgment || 'Information to be added.'}
              </p>
            </section>

            {/* G. Legal Principles Established */}
            <section className="editorial-card border border-navy/10 p-7 sm:p-8 shadow-editorial">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Section VI · Doctrinal Contribution
              </p>
              <h2 className="font-serif text-2xl text-navy font-semibold mb-4">
                Legal Principles Established
              </h2>
              {caseItem.legalPrinciples && caseItem.legalPrinciples.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {caseItem.legalPrinciples.map((prin, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 bg-ivory border-l-2 border-gold"
                    >
                      <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-navy leading-snug">{prin}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-charcoal/65 italic">Information to be added.</p>
              )}
            </section>

            {/* I. Impact on Indian Law */}
            <section className="editorial-card border border-navy/10 p-7 sm:p-8 shadow-editorial space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                  Section VII · Jurisprudence &amp; Legacy
                </p>
                <h2 className="font-serif text-2xl text-navy font-semibold">
                  Impact on Indian Law
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                    Constitutional &amp; Subject Significance
                  </h3>
                  <p className="text-sm text-[var(--text-primary)]/80 leading-relaxed">
                    {caseItem.constitutionalImpact || 'Information to be added.'}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2">
                    Subsequent Position &amp; Long-Term Impact
                  </h3>
                  <p className="text-sm text-[var(--text-primary)]/80 leading-relaxed">
                    {caseItem.longTermImpact || 'Information to be added.'}
                  </p>
                </div>
              </div>
            </section>

            {/* J. Timeline */}
            <section className="editorial-card border border-navy/10 p-7 sm:p-8 shadow-editorial">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Section VIII · Chronology
              </p>
              <h2 className="font-serif text-2xl text-navy font-semibold mb-5">
                Case Timeline
              </h2>
              <Timeline events={caseItem.timeline} />
            </section>
          </div>

          {/* Right Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-8">
            {/* H. Constitutional and Legal Provisions Involved (Clickable!) */}
            <section className="editorial-card border border-navy/10 p-6 shadow-editorial">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Interactive Cross-Reference
              </p>
              <h2 className="font-serif text-xl text-navy font-semibold mb-4">
                Constitutional &amp; Legal Provisions
              </h2>

              <div className="space-y-5">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 mb-2.5">
                    Constitutional Articles
                  </h3>
                  {caseItem.constitutionalArticles && caseItem.constitutionalArticles.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {caseItem.constitutionalArticles.map((art) => (
                        <Link
                          key={art}
                          to={`/search?q=${encodeURIComponent(art)}`}
                          className="px-3 py-1.5 text-xs font-semibold bg-navy text-gold hover:bg-gold hover:text-navy transition-colors"
                          title={`Search all cases involving ${art}`}
                        >
                          {art}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-charcoal/60 italic">
                      No specific Constitutional Article tagged for this entry.
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 mb-2.5">
                    Statutes &amp; Provisions
                  </h3>
                  {caseItem.statutes && caseItem.statutes.length > 0 ? (
                    <div className="space-y-3">
                      {caseItem.statutes.map((st, idx) => (
                        <div key={idx} className="bg-ivory p-3.5 border border-navy/10">
                          <p className="text-xs font-semibold text-navy mb-2">{st.name}</p>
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
                  ) : (
                    <p className="text-xs text-charcoal/60 italic">Information to be added.</p>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 mb-2.5">
                    Related Legal Keywords
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {(caseItem.legalKeywords || []).map((kw) => (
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
              </div>
            </section>

            {/* L. References & Sources */}
            <section className="editorial-card border border-navy/10 p-6 shadow-editorial">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Primary Verification
              </p>
              <h2 className="font-serif text-xl text-navy font-semibold mb-3">
                References &amp; Sources
              </h2>
              {caseItem.sources && caseItem.sources.length > 0 ? (
                <ul className="space-y-2.5 text-sm">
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
              ) : (
                <p className="text-sm text-charcoal/65 italic">Information to be added.</p>
              )}
              <p className="text-[11px] text-slate-secondary mt-4 pt-3 border-t border-navy/10 leading-relaxed">
                Verify full-text judgment, paragraph numbering, and subsequent legislative updates
                (such as BNS/BNSS/Income-tax Act, 2025) against official court records.
              </p>
            </section>

            {/* K. Related Cases */}
            <section className="editorial-card border border-navy/10 p-6 shadow-editorial no-print">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark mb-1">
                Connected Precedents
              </p>
              <h2 className="font-serif text-xl text-navy font-semibold mb-4">
                Related Cases
              </h2>
              {relatedCases.length > 0 ? (
                <div className="space-y-3">
                  {relatedCases.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/cases/${rel.slug}`}
                      className="block p-3.5 bg-ivory/75 border border-navy/10 hover:border-gold transition-colors group"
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
              ) : (
                <p className="text-sm text-charcoal/65 italic">Information to be added.</p>
              )}
            </section>

            {/* Back Navigation Buttons */}
            <div className="flex flex-col gap-2.5 no-print">
              {subjectObj && (
                <Link to={`/subjects/${subjectObj.slug}`} className="btn-outline-navy w-full">
                  <ArrowLeft className="w-4 h-4" />
                  Back to {subjectObj.shortName}
                </Link>
              )}
              <Link to="/explore" className="btn-outline-navy w-full">
                <ArrowLeft className="w-4 h-4" />
                Back to All Landmark Cases
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
