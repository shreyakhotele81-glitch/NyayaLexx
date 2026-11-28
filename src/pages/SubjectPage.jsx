import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, SearchX, SlidersHorizontal } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import BackButton from '../components/BackButton';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import CaseCard from '../components/CaseCard';
import { ALL_CASE_ENTRIES, getCasesBySubject } from '../data/cases';
import { getSubjectBySlug } from '../data/subjects';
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
  sortBy: 'newest',
};

export default function SubjectPage() {
  const { slug } = useParams();
  const subject = getSubjectBySlug(slug);

  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [showFilters, setShowFilters] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedIds());

  useEffect(() => {
    setQuery('');
    setFilters(INITIAL_FILTERS);
    setShowFilters(false);
  }, [slug]);

  useEffect(() => {
    if (subject) {
      document.title = `${subject.name} | India's Landmark Cases`;
    } else {
      document.title = "Subject Not Found | India's Landmark Cases";
    }
  }, [subject]);

  const subjectCases = useMemo(() => {
    if (!subject) return [];
    return getCasesBySubject(subject.name);
  }, [subject]);

  const hasActiveSearch = query.trim().length > 0;
  const activeFilterCount = [
    filters.yearRange,
    filters.court,
    filters.article,
    filters.principle,
    filters.caseType,
  ].filter(Boolean).length;

  const searchedCases = useMemo(() => {
    if (!subject) return [];
    return searchCases(ALL_CASE_ENTRIES, query, {
      subject: subject.name,
      deduplicateCanonical: false,
    });
  }, [subject, query]);

  const facets = useMemo(() => extractFilterFacets(subjectCases), [subjectCases]);

  const filteredCases = useMemo(() => {
    const sortMode =
      hasActiveSearch && filters.sortBy === 'newest' ? 'relevance' : filters.sortBy;
    return filterAndSortCases(searchedCases, {
      ...filters,
      sortBy: sortMode,
      hasActiveSearch,
    });
  }, [searchedCases, filters, hasActiveSearch]);

  const handleToggleBookmark = (caseId) => {
    toggleCaseBookmark(caseId);
    setBookmarkedIds(getBookmarkedIds());
  };

  const handleClearSearchAndFilters = () => {
    setQuery('');
    setFilters(INITIAL_FILTERS);
  };

  if (!subject) {
    return (
      <div className="min-h-screen pt-32 pb-20" style={{ backgroundColor: 'var(--bg-page)' }}>
        <div className="editorial-container max-w-xl text-center editorial-card border border-navy/10 p-12 shadow-editorial">
          <h1 className="font-serif text-3xl text-navy font-semibold mb-3">
            Legal Subject Not Found
          </h1>
          <p className="text-sm text-[var(--text-muted)] mb-6">
            The requested legal subject does not exist in this archive.
          </p>
          <Link to="/subjects" className="btn-primary">
            <ArrowLeft className="w-4 h-4" />
            All Legal Subjects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-page)' }}>
      {/* Clean Subject Header */}
      <section className="bg-navy text-white pt-28 pb-12 border-b border-gold/25">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
            <BackButton dark fallback="/subjects" />
            <Breadcrumbs
              dark
              items={[
                { label: 'Home', to: '/' },
                { label: 'Subjects', to: '/subjects' },
                { label: subject.name },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-3 mb-3">
            <span className="px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] bg-gold text-navy">
              {subjectCases.length} {subjectCases.length === 1 ? 'Case' : 'Cases'}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-tight mb-3">
            {subject.name}
          </h1>

          <p className="text-base text-white/80 leading-relaxed max-w-3xl">
            {subject.intro}
          </p>
        </div>
      </section>

      {/* Simplified Search, Optional Filters & Case List */}
      <section className="py-10 sm:py-14">
        <div className="editorial-container space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start gap-4">
            <div className="flex-1">
              <SearchBar
                value={query}
                onChange={(val) => setQuery(val)}
                onSubmit={(val) => setQuery(val)}
                onClear={() => setQuery('')}
                placeholder={`Search within ${subject.name}...`}
                suggestions={subject.suggestedQueries}
                buttonLabel="Search"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              className="btn-outline-navy py-4 shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>
          </div>

          {showFilters && (
            <FilterPanel
              filters={filters}
              onFilterChange={(k, v) => setFilters((prev) => ({ ...prev, [k]: v }))}
              onReset={() => setFilters(INITIAL_FILTERS)}
              facets={facets}
              showSubjectFilter={false}
              hasActiveSearch={hasActiveSearch}
            />
          )}

          {/* Simple Count Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--text-muted)]">
              Showing <strong className="text-navy">{filteredCases.length}</strong> of{' '}
              <strong className="text-navy">{subjectCases.length}</strong> cases
              {hasActiveSearch && (
                <span>
                  {' '}
                  for &ldquo;<strong className="text-navy">{query.trim()}</strong>&rdquo;
                </span>
              )}
            </p>

            {(hasActiveSearch || activeFilterCount > 0) && (
              <button
                type="button"
                onClick={handleClearSearchAndFilters}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark hover:text-navy underline"
              >
                Reset
              </button>
            )}
          </div>

          {/* Case Cards Grid */}
          {filteredCases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCases.map((caseItem) => (
                <CaseCard
                  key={caseItem.id}
                  caseItem={caseItem}
                  highlightQuery={query}
                  isBookmarked={bookmarkedIds.includes(caseItem.id)}
                  onToggleBookmark={handleToggleBookmark}
                  showMatchedFields={hasActiveSearch}
                />
              ))}
            </div>
          ) : (
            <div className="editorial-card border border-navy/10 p-12 text-center shadow-editorial">
              <SearchX className="w-10 h-10 text-gold-dark mx-auto mb-3" />
              <h3 className="font-serif text-2xl text-navy font-semibold mb-2">
                No matching cases found.
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-6">
                Try searching with a different keyword or legal provision.
              </p>
              <button
                type="button"
                onClick={handleClearSearchAndFilters}
                className="btn-primary"
              >
                Clear Search
              </button>
            </div>
          )}

          <div className="pt-6 border-t border-navy/10 flex flex-wrap gap-3">
            <Link to="/subjects" className="btn-outline-navy">
              <ArrowLeft className="w-4 h-4" />
              All Legal Subjects
            </Link>
            <Link to="/explore" className="btn-outline-navy">
              Global Search
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
