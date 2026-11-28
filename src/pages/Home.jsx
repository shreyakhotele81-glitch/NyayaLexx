import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Landmark, Scale, Search } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import CaseCard from '../components/CaseCard';
import SearchBar from '../components/SearchBar';
import { getFeaturedCases, UNIQUE_CASES } from '../data/cases';
import { LEGAL_SUBJECTS } from '../data/subjects';
import { getBookmarkedIds, toggleCaseBookmark } from '../utils/storage';

export default function Home() {
  const navigate = useNavigate();
  const [quickSearch, setQuickSearch] = useState('');
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedIds());
  const featuredCases = getFeaturedCases();

  useEffect(() => {
    document.title = "India's Landmark Cases | Digital Archive of Judicial Legacy";
  }, []);

  const handleToggleBookmark = (caseId) => {
    toggleCaseBookmark(caseId);
    setBookmarkedIds(getBookmarkedIds());
  };

  const handleGlobalSearch = (query) => {
    const trimmed = String(query || '').trim();
    if (!trimmed) {
      navigate('/explore');
      return;
    }
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <HeroSection
        eyebrow="AN ARCHIVE OF INDIA'S JUDICIAL LEGACY"
        title={
          <>
            INDIA&apos;S
            <br />
            LANDMARK CASES
          </>
        }
        punchline="Cases that have revolutionised India's legal history."
        subtitle="Explore the judicial decisions that shaped our Constitution, defined our rights, and transformed the legal landscape of India."
        image="/images/supreme-court-hero.jpg"
        showScrollIndicator
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/explore" className="btn-primary px-7 py-3.5">
            EXPLORE LANDMARK CASES
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/about" className="btn-secondary px-7 py-3.5">
            ABOUT THE PROJECT
          </Link>
        </div>

        {/* Quick Global Archive Search inside Hero */}
        <div className="mt-10 max-w-2xl bg-navy/75 backdrop-blur-md border border-gold/30 p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-[0.16em] text-gold font-semibold mb-2.5 flex items-center gap-2">
            <Search className="w-3.5 h-3.5" />
            Search Across All {LEGAL_SUBJECTS.length} Legal Subjects &amp; {UNIQUE_CASES.length} Curated Cases
          </p>
          <SearchBar
            dark
            value={quickSearch}
            onChange={setQuickSearch}
            onSubmit={handleGlobalSearch}
            buttonLabel="Search"
            placeholder="Try Article 14, Basic Structure, D.K. Basu, Section 377..."
            suggestions={['Article 14', 'Article 21', 'Basic Structure', 'Right to Privacy', 'Natural Justice']}
          />
        </div>
      </HeroSection>

      {/* 2. Introduction Section */}
      <section id="introduction" className="section-ivory py-20 sm:py-28 border-b border-navy/10">
        <div className="editorial-container">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark mb-3">
              Judicial Foundations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy font-semibold leading-tight mb-5">
              Understanding the Decisions That Shaped a Nation
            </h2>
            <div className="gold-rule-center mb-6" />
            <p className="text-base sm:text-lg text-[var(--text-primary)]/80 leading-relaxed">
              India&apos;s constitutional and statutory architecture has been profoundly shaped by
              judicial interpretation. From safeguarding the Basic Structure of the Constitution to
              expanding procedural fairness, industrial accountability, and human dignity, landmark
              judgments translate constitutional text into living legal principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <article className="editorial-card p-8 sm:p-10 group">
              <div className="w-12 h-12 bg-navy text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                <Landmark className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-dark font-semibold mb-2">
                01 · Pillar
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-navy font-semibold mb-3">
                Constitutional Evolution
              </h3>
              <div className="gold-rule w-16 mb-4" />
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Tracing how Constitution Benches delineated Parliamentary amending limits under
                Article 368, fortified federalism under Article 356, and interlinked Articles 14,
                19, and 21 into an integrated charter of liberty.
              </p>
            </article>

            <article className="editorial-card p-8 sm:p-10 group">
              <div className="w-12 h-12 bg-navy text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                <Scale className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-dark font-semibold mb-2">
                02 · Pillar
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-navy font-semibold mb-3">
                Judicial Milestones
              </h3>
              <div className="gold-rule w-16 mb-4" />
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Examining pivotal precedents across criminal procedure, contracts, torts, corporate
                governance, insolvency, and arbitration that established enduring doctrinal tests
                and procedural safeguards.
              </p>
            </article>

            <article className="editorial-card p-8 sm:p-10 group">
              <div className="w-12 h-12 bg-navy text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                <Compass className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-dark font-semibold mb-2">
                03 · Pillar
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-navy font-semibold mb-3">
                Legal Transformation
              </h3>
              <div className="gold-rule w-16 mb-4" />
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Understanding how judicial reasoning has continuously catalysed statutory reform,
                protected vulnerable communities, balanced industrial growth with ecological trust,
                and deepened institutional accountability.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Statistics Section (Illustrative Demonstration Metrics) */}
      <section className="bg-navy text-white py-20 border-b border-gold/25 relative overflow-hidden">
        {/* Decorative background texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
             style={{ backgroundImage: 'repeating-linear-gradient(45deg, #B89A62 0, #B89A62 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

        <div className="editorial-container relative">
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold mb-2">
              Archive at a Glance
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white/90">
              Scope of the Legal Archive
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gold/20">
            {/* Stat 1 */}
            <div className="p-10 sm:p-14 text-center border-b md:border-b-0 md:border-r border-gold/15 relative group hover:bg-white/[0.03] transition-colors">
              <p className="font-serif text-6xl sm:text-7xl font-semibold text-gold leading-none mb-3 group-hover:text-gold-light transition-colors">
                100+
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/80 font-semibold mb-2">
                Landmark Cases
              </p>
              <div className="h-px w-10 bg-gold/40 mx-auto mb-3" />
              <p className="text-xs text-white/40 leading-relaxed">
                {UNIQUE_CASES.length} unique precedents indexed across all subjects
              </p>
            </div>

            {/* Stat 2 (center — slightly elevated) */}
            <div className="p-10 sm:p-14 text-center border-b md:border-b-0 md:border-r border-gold/15 bg-white/[0.04] relative group hover:bg-white/[0.07] transition-colors">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
              <p className="font-serif text-6xl sm:text-7xl font-semibold text-gold leading-none mb-3 group-hover:text-gold-light transition-colors">
                15+
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/80 font-semibold mb-2">
                Legal Subjects
              </p>
              <div className="h-px w-10 bg-gold/40 mx-auto mb-3" />
              <p className="text-xs text-white/40 leading-relaxed">
                {LEGAL_SUBJECTS.length} curated compendiums actively maintained
              </p>
            </div>

            {/* Stat 3 */}
            <div className="p-10 sm:p-14 text-center relative group hover:bg-white/[0.03] transition-colors">
              <p className="font-serif text-6xl sm:text-7xl font-semibold text-gold leading-none mb-3 group-hover:text-gold-light transition-colors">
                75+
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-white/80 font-semibold mb-2">
                Years of Judicial History
              </p>
              <div className="h-px w-10 bg-gold/40 mx-auto mb-3" />
              <p className="text-xs text-white/40 leading-relaxed">
                Foundational common law through contemporary constitutional rulings
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-white/30 mt-6 tracking-wide">
            Illustrative archive metrics — not verified live counts.
          </p>
        </div>
      </section>

      {/* 4. Featured Cases Section */}
      <section className="section-alt py-20 sm:py-24">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark mb-2">
                Curated Highlights
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy font-semibold">
                Featured Landmark Decisions
              </h2>
              <div className="gold-rule w-32 mt-4" />
            </div>
            <Link to="/explore" className="btn-outline-navy shrink-0">
              Explore Complete Archive
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredCases.map((caseItem) => (
              <CaseCard
                key={caseItem.id}
                caseItem={caseItem}
                isBookmarked={bookmarkedIds.includes(caseItem.id)}
                onToggleBookmark={handleToggleBookmark}
              />
            ))}
          </div>

          {/* Bottom Archive CTA */}
          <div className="mt-14 bg-navy text-white p-8 sm:p-12 border border-gold/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Complete Subject-Wise Repository
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                Explore All {LEGAL_SUBJECTS.length} Legal Subjects &amp; Search by Constitutional Article
              </h3>
              <p className="text-sm text-white/75 mt-2 leading-relaxed">
                Browse Constitutional Law, CrPC, Contract Act, Torts, Company Law, IBC, Family Law,
                Property Law, Jurisprudence, Administrative Law, Labour Law, ADR, Public
                International Law, Environment Law, Interpretation of Statutes, IPR, and Taxation Law.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/explore" className="btn-primary">
                Explore All Cases
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/subjects" className="btn-secondary">
                View All Subjects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
