import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import BackButton from '../components/BackButton';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import CaseCard from '../components/CaseCard';
import { ALL_CASE_ENTRIES, UNIQUE_CASES } from '../data/cases';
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

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(urlQuery);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedIds());

  useEffect(() => {
    setQuery(urlQuery);
    document.title = urlQuery
      ? `Search: ${urlQuery} | India's Landmark Cases`
      : "Global Search | India's Landmark Cases";
  }, [urlQuery]);

  const hasActiveSearch = query.trim().length > 0;

  const matchedCases = useMemo(() => {
    return searchCases(ALL_CASE_ENTRIES, query, { deduplicateCanonical: true });
  }, [query]);

  const facets = useMemo(() => {
    return extractFilterFacets(matchedCases.length > 0 ? matchedCases : UNIQUE_CASES);
  }, [matchedCases]);

  const finalResults = useMemo(() => {
    return filterAndSortCases(matchedCases, {
      ...filters,
      hasActiveSearch,
    });
  }, [matchedCases, filters, hasActiveSearch]);

  const handleQueryChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val.trim() }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleClear = () => {
    setQuery('');
    setFilters(INITIAL_FILTERS);
    setSearchParams({});
  };

  const handleToggleBookmark = (caseId) => {
    toggleCaseBookmark(caseId);
    setBookmarkedIds(getBookmarkedIds());
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-page)" }}>
      {/* Header */}
      <section className="bg-navy text-white pt-28 pb-12 border-b border-gold/25">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <BackButton dark fallback="/explore" />
            <Breadcrumbs
              dark
              items={[
                { label: 'Home', to: '/' },
                { label: 'Explore Cases', to: '/explore' },
                { label: 'Search Results' },
              ]}
            />
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold mt-3 mb-2">
            Cross-Subject Legal Search
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white">
            {hasActiveSearch ? (
              <>
                Results for <span className="text-gold italic">&ldquo;{query.trim()}&rdquo;</span>
              </>
            ) : (
              'Search All Landmark Cases'
            )}
          </h1>
          <p className="text-sm sm:text-base text-white/75 mt-3">
            {finalResults.length}{' '}
            {finalResults.length === 1 ? 'matching precedent' : 'matching precedents'} across all{' '}
            {LEGAL_SUBJECTS.length} legal subjects.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="editorial-container space-y-6">
          <div className="editorial-card border border-gold/35 p-6 sm:p-8 shadow-editorial">
            <SearchBar
              value={query}
              onChange={handleQueryChange}
              onSubmit={(val) =>
                val.trim() ? setSearchParams({ q: val.trim() }) : setSearchParams({})
              }
              onClear={handleClear}
            />
          </div>

          <FilterPanel
            filters={filters}
            onFilterChange={(k, v) => setFilters((prev) => ({ ...prev, [k]: v }))}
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
                  showMatchedFields={hasActiveSearch}
                />
              ))}
            </div>
          ) : (
            <div className="editorial-card border border-navy/10 p-12 text-center shadow-editorial">
              <SearchX className="w-10 h-10 text-gold-dark mx-auto mb-3" />
              <h2 className="font-serif text-2xl text-navy font-semibold mb-2">
                No matching cases found.
              </h2>
              <p className="text-sm text-[var(--text-muted)] mb-6">
                Try searching with a different keyword or legal provision such as Article 14,
                Article 21, Basic Structure, Natural Justice, or Section 377.
              </p>
              <button type="button" onClick={handleClear} className="btn-primary">
                Clear Search
              </button>
            </div>
          )}

          <div className="pt-4">
            <Link to="/explore" className="btn-outline-navy">
              <ArrowLeft className="w-4 h-4" />
              Back to Explore Cases
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
