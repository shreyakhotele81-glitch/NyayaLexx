import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, SearchX } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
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
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedIds());

  useEffect(() => {
    setQuery('');
    setFilters(INITIAL_FILTERS);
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

  // Subject-scoped search using the exact same intelligent search engine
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
      <div className="bg-ivory min-h-screen pt-32 pb-20">
        <div className="editorial-container max-w-xl text-center bg-white border border-navy/10 p-12 shadow-editorial">
          <h1 className="font-serif text-3xl text-navy font-semibold mb-3">
            Legal Subject Not Found
          </h1>
          <p className="text-sm text-[var(--text-muted)] mb-6">
            The requested legal subject does not exist in this archive.
          </p>
          <Link to="/explore" className="btn-primary">
            <ArrowLeft className="w-4 h-4" />
            Return to Explore Cases
          </Link>
        </div>
      </div>
    );
  }

  const placeholderText = `Search within ${subject.name}... Try ${(
    subject.suggestedQueries || []
  )
    .slice(0, 3)
    .join(', ')}...`;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-page)" }}>
      {/* Subject Page Header */}
      <section className="bg-navy text-white pt-28 pb-14 border-b border-gold/25">
        <div className="editorial-container">
          <Breadcrumbs
            dark
            items={[
              { label: 'Home', to: '/' },
              { label: 'Explore Cases', to: '/explore' },
              { label: subject.name },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 mt-4 mb-3">
            <span className="px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] bg-gold text-navy">
              {subjectCases.length} {subjectCases.length === 1 ? 'Landmark Case' : 'Landmark Cases'}
            </span>
            {subject.sourceCompendium && (
              <span className="text-xs text-gold-light uppercase tracking-[0.12em]">
                {subject.sourceCompendium}
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white leading-tight mb-4">
            {subject.name}
          </h1>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-3xl">
            {subject.intro}
          </p>
        </div>
      </section>

      {/* Subject-Level Search & Filters */}
      <section className="py-10 sm:py-14">
        <div className="editorial-container space-y-6">
          <div className="editorial-card border border-gold/35 p-6 sm:p-8 shadow-editorial">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold">
                Search Within {subject.name}
              </h2>
              <span className="text-xs text-slate-secondary inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-gold-dark" />
                Scoped to {subjectCases.length} cases in {subject.shortName}
              </span>
            </div>

            <SearchBar
              value={query}
              onChange={(val) => setQuery(val)}
              onSubmit={(val) => setQuery(val)}
              onClear={() => setQuery('')}
              placeholder={placeholderText}
              suggestions={subject.suggestedQueries}
              buttonLabel="Filter Subject"
            />
          </div>

          <FilterPanel
            filters={filters}
            onFilterChange={(k, v) => setFilters((prev) => ({ ...prev, [k]: v }))}
            onReset={() => setFilters(INITIAL_FILTERS)}
            facets={facets}
            showSubjectFilter={false}
            hasActiveSearch={hasActiveSearch}
          />

          {/* Results Summary Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-sm text-charcoal/80">
              Showing <strong className="text-navy">{filteredCases.length}</strong> of{' '}
              <strong className="text-navy">{subjectCases.length}</strong> cases in{' '}
              <strong className="text-navy">{subject.name}</strong>
              {hasActiveSearch && (
                <span>
                  {' '}
                  matching &ldquo;<strong className="text-navy">{query.trim()}</strong>&rdquo;
                </span>
              )}
            </p>

            {(hasActiveSearch ||
              filters.yearRange ||
              filters.court ||
              filters.article ||
              filters.principle ||
              filters.caseType) && (
              <button
                type="button"
                onClick={handleClearSearchAndFilters}
                className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark hover:text-navy underline"
              >
                Clear Search &amp; Filters
              </button>
            )}
          </div>

          {/* Case Cards Grid or Empty State */}
          {filteredCases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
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
            <Link to="/explore" className="btn-outline-navy">
              <ArrowLeft className="w-4 h-4" />
              Back to All Subjects &amp; Global Search
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
