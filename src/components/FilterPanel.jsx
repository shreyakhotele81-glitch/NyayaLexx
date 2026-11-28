import React from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

export default function FilterPanel({
  filters,
  onFilterChange,
  onReset,
  facets,
  subjects = [],
  showSubjectFilter = false,
  hasActiveSearch = false,
}) {
  const hasAnyFilter =
    Boolean(filters.subject) ||
    Boolean(filters.yearRange) ||
    Boolean(filters.court) ||
    Boolean(filters.article) ||
    Boolean(filters.principle) ||
    Boolean(filters.caseType);

  const selectClass =
    'w-full px-3 py-2.5 bg-white border border-navy/20 text-xs sm:text-sm text-charcoal focus:border-gold focus:outline-none';

  return (
    <div className="editorial-card border border-navy/10 p-5 sm:p-6 shadow-editorial">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-navy/10">
        <div className="flex items-center gap-2 text-navy">
          <SlidersHorizontal className="w-4 h-4 text-gold-dark" />
          <h3 className="font-serif text-base font-semibold">Filter &amp; Sort Precedents</h3>
        </div>

        <div className="flex items-center gap-4">
          {hasAnyFilter && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark hover:text-navy transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {showSubjectFilter && (
          <div>
            <label
              htmlFor="filter-subject"
              className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 mb-1"
            >
              Legal Subject
            </label>
            <select
              id="filter-subject"
              value={filters.subject}
              onChange={(e) => onFilterChange('subject', e.target.value)}
              className={selectClass}
            >
              <option value="">All Subjects</option>
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.name}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="filter-year"
            className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 mb-1"
          >
            Judgment Era
          </label>
          <select
            id="filter-year"
            value={filters.yearRange}
            onChange={(e) => onFilterChange('yearRange', e.target.value)}
            className={selectClass}
          >
            <option value="">All Years</option>
            <option value="pre-1970">Pre-1970</option>
            <option value="1970-1989">1970 – 1989</option>
            <option value="1990-2009">1990 – 2009</option>
            <option value="2010-present">2010 – Present</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-court"
            className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 mb-1"
          >
            Court / Forum
          </label>
          <select
            id="filter-court"
            value={filters.court}
            onChange={(e) => onFilterChange('court', e.target.value)}
            className={selectClass}
          >
            <option value="">All Courts</option>
            {(facets.courts || []).map((court) => (
              <option key={court} value={court}>
                {court}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-article"
            className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 mb-1"
          >
            Constitutional Article
          </label>
          <select
            id="filter-article"
            value={filters.article}
            onChange={(e) => onFilterChange('article', e.target.value)}
            className={selectClass}
          >
            <option value="">All Articles</option>
            {(facets.articles || []).map((art) => (
              <option key={art} value={art}>
                {art}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-principle"
            className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 mb-1"
          >
            Legal Principle
          </label>
          <select
            id="filter-principle"
            value={filters.principle}
            onChange={(e) => onFilterChange('principle', e.target.value)}
            className={selectClass}
          >
            <option value="">All Principles</option>
            {(facets.principles || []).map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {!showSubjectFilter && (
          <div>
            <label
              htmlFor="filter-type"
              className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 mb-1"
            >
              Case Classification
            </label>
            <select
              id="filter-type"
              value={filters.caseType}
              onChange={(e) => onFilterChange('caseType', e.target.value)}
              className={selectClass}
            >
              <option value="">All Classifications</option>
              {(facets.caseTypes || []).map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label
            htmlFor="filter-sort"
            className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal/65 mb-1"
          >
            Sort Order
          </label>
          <select
            id="filter-sort"
            value={filters.sortBy}
            onChange={(e) => onFilterChange('sortBy', e.target.value)}
            className={selectClass}
          >
            {hasActiveSearch && <option value="relevance">Relevance</option>}
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="alphabetical">Alphabetical (A–Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
