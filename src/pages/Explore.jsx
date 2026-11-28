import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, SearchX, Sparkles } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import SearchBar from '../components/SearchBar';
import SubjectCard from '../components/SubjectCard';
import CaseCard from '../components/CaseCard';
import FilterPanel from '../components/FilterPanel';
import { ALL_CASE_ENTRIES, UNIQUE_CASES, getCasesBySubject } from '../data/cases';
import { LEGAL_SUBJECTS } from '../data/subjects';
import { searchCases } from '../utils/searchCases';
import { extractFilterFacets, filterAndSortCases } from '../utils/filterCases';
import { getBookmarkedIds, toggleCaseBookmark } from '../utils/storage';

const INITIAL_FILTERS = {
  subject: '',
  yearRange: '',
  court: '',
  article: '',
  principle: '',
  caseType: '',
  sortBy: 'relevance',
};

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedIds());

  useEffect(() => {
    document.title = "Explore Landmark Cases | India's Landmark Cases";
  }, []);

  useEffect(() => {
    const paramQ = searchParams.get('q') || '';
    if (paramQ !== query) {
      setQuery(paramQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const hasActiveSearch = query.trim().length > 0;
  const hasAnyFilter =
    Boolean(filters.subject) ||
    Boolean(filters.yearRange) ||
    Boolean(filters.court) ||
    Boolean(filters.article) ||
    Boolean(filters.principle) ||
    Boolean(filters.caseType);

  const searchedCases = useMemo(() => {
    if (!hasActiveSearch && !hasAnyFilter) return [];
    return searchCases(ALL_CASE_ENTRIES, query, { deduplicateCanonical: true });
  }, [query, hasActiveSearch, hasAnyFilter]);

  const facets = useMemo(() => {
    const base = searchedCases.length > 0 ? searchedCases : UNIQUE_CASES;
    return extractFilterFacets(base);
  }, [searchedCases]);

  const finalResults = useMemo(() => {
    if (!hasActiveSearch && !hasAnyFilter) return [];
    return filterAndSortCases(searchedCases, {
      ...filters,
      hasActiveSearch,
    });
  }, [searchedCases, filters, hasActiveSearch, hasAnyFilter]);

  const handleSearchChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val.trim() }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleSearchSubmit = (val) => {
    const trimmed = String(val || '').trim();
    if (trimmed) {
      setSearchParams({ q: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const handleClearSearch = () => {
    setQuery('');
    setFilters(INITIAL_FILTERS);
    setSearchParams({});
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleToggleBookmark = (caseId) => {
    toggleCaseBookmark(caseId);
    setBookmarkedIds(getBookmarkedIds());
  };

  return (
    <div>
      <HeroSection
        compact
        eyebrow="Digital Judicial Archive"
        title="Explore India's Landmark Cases"
        subtitle="Discover the judicial decisions that shaped India's legal framework."
        image="/images/supreme-court-hero.jpg"
      >
        <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.16em] text-gold-light">
          <span className="inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-gold" />
            <strong className="text-white">{UNIQUE_CASES.length}</strong> Unique Landmark Cases
          </span>
          <span className="text-white/30">|</span>
          <span>
            <strong className="text-white">{LEGAL_SUBJECTS.length}</strong> Legal Subjects
          </span>
          <span className="text-white/30">|</span>
          <span>
            <strong className="text-white">{ALL_CASE_ENTRIES.length}</strong> Subject-Wise Entries
          </span>
        </div>
      </HeroSection>

      {/* Global Case Search Section */}
      <section className="section-ivory py-12 sm:py-16 border-b border-navy/10">
        <div className="editorial-container">
          <div className="editorial-card border border-gold/35 p-6 sm:p-9 shadow-editorial">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Global Multi-Field Search Engine
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-navy font-semibold">
                  Search Across All Cases, Constitutional Articles &amp; Principles
                </h2>
              </div>
              <span className="text-xs text-charcoal/65">
                Searches titles, citations, judges, facts, issues, holdings, articles &amp; statutes
              </span>
            </div>

            <SearchBar
              value={query}
              onChange={handleSearchChange}
              onSubmit={handleSearchSubmit}
              onClear={handleClearSearch}
              suggestions={[
                'Article 14',
                'Article 21',
                'Article 19',
                'Basic Structure',
                'Right to Privacy',
                'Natural Justice',
                'Section 377',
                'D.K. Basu',
                'Environmental Protection',
                'Justice D.Y. Chandrachud',
              ]}
            />
          </div>

          {/* Search Results Panel (shown whenever user enters a query or selects a filter) */}
          {(hasActiveSearch || hasAnyFilter) && (
            <div className="mt-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Global Search Results
                  </p>
                  <h3 className="font-serif text-2xl text-navy font-semibold">
                    {finalResults.length} {finalResults.length === 1 ? 'Matching Case' : 'Matching Cases'}
                    {hasActiveSearch && (
                      <span className="font-normal text-charcoal/70">
                        {' '}
                        for &ldquo;<span className="text-navy font-semibold">{query.trim()}</span>&rdquo;
                      </span>
                    )}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {hasActiveSearch && (
                    <Link
                      to={`/search?q=${encodeURIComponent(query.trim())}`}
                      className="btn-outline-navy"
                    >
                      Dedicated Results View
                    </Link>
                  )}
                  <button type="button" onClick={handleClearSearch} className="btn-primary">
                    Clear Search
                  </button>
                </div>
              </div>

              <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={() => setFilters(INITIAL_FILTERS)}
                facets={facets}
                subjects={LEGAL_SUBJECTS}
                showSubjectFilter
                hasActiveSearch={hasActiveSearch}
              />

              {finalResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {finalResults.map((caseItem) => (
                    <CaseCard
                      key={caseItem.id}
                      caseItem={caseItem}
                      highlightQuery={query}
                      isBookmarked={bookmarkedIds.includes(caseItem.id)}
                      onToggleBookmark={handleToggleBookmark}
                      showMatchedFields
                    />
                  ))}
                </div>
              ) : (
                <div className="editorial-card border border-navy/10 p-12 text-center shadow-editorial">
                  <SearchX className="w-10 h-10 text-gold-dark mx-auto mb-3" />
                  <h4 className="font-serif text-2xl text-navy font-semibold mb-2">
                    No matching cases found.
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] mb-6">
                    Try searching with a different keyword, statutory section, or constitutional
                    article (e.g., Article 14, Basic Structure, or Section 125).
                  </p>
                  <button type="button" onClick={handleClearSearch} className="btn-primary">
                    Clear Search
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Legal Subject Categories Grid */}
      <section id="subjects" className="section-alt py-16 sm:py-20">
        <div className="editorial-container">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark mb-2">
              Browse by Discipline
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy font-semibold mb-3">
              Legal Subject Categories
            </h2>
            <div className="gold-rule w-28 mb-4" />
            <p className="text-sm sm:text-base text-charcoal/75">
              Select any of the {LEGAL_SUBJECTS.length} curated legal subjects below to open its
              dedicated subject repository with subject-level search and filtering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {LEGAL_SUBJECTS.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                caseCount={getCasesBySubject(subject.name).length}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
