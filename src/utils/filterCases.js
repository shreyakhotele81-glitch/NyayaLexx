import { normalizeSearchText, normalizeArticlesInText } from './normalizeSearch.js';

/**
 * Filter and sort cases cleanly without breaking active search results.
 */
export function filterAndSortCases(cases = [], filters = {}) {
  const {
    subject = '',
    yearRange = '',
    court = '',
    article = '',
    principle = '',
    caseType = '',
    sortBy = 'relevance',
    hasActiveSearch = false,
  } = filters;

  let filtered = [...cases];

  if (subject) {
    filtered = filtered.filter(
      (c) => normalizeSearchText(c.subject) === normalizeSearchText(subject)
    );
  }

  if (yearRange) {
    filtered = filtered.filter((c) => {
      const y = Number(c.year);
      switch (yearRange) {
        case 'pre-1970':
          return y < 1970;
        case '1970-1989':
          return y >= 1970 && y <= 1989;
        case '1990-2009':
          return y >= 1990 && y <= 2009;
        case '2010-present':
          return y >= 2010;
        default:
          return String(y) === String(yearRange);
      }
    });
  }

  if (court) {
    filtered = filtered.filter(
      (c) => normalizeSearchText(c.court) === normalizeSearchText(court)
    );
  }

  if (article) {
    const normArt = normalizeArticlesInText(article.toLowerCase()).trim();
    filtered = filtered.filter((c) =>
      (c.constitutionalArticles || []).some((a) => {
        const normItem = normalizeArticlesInText(a.toLowerCase()).trim();
        return (
          normItem === normArt ||
          normItem.startsWith(`${normArt}(`) ||
          normItem.includes(normArt)
        );
      })
    );
  }

  if (principle) {
    const normPrin = normalizeSearchText(principle);
    filtered = filtered.filter(
      (c) =>
        (c.legalPrinciples || []).some((p) => normalizeSearchText(p).includes(normPrin)) ||
        (c.legalKeywords || []).some((k) => normalizeSearchText(k).includes(normPrin))
    );
  }

  if (caseType) {
    filtered = filtered.filter((c) => {
      const origin = c.origin || 'Indian Judicial Decision';
      return normalizeSearchText(origin) === normalizeSearchText(caseType);
    });
  }

  // Sorting
  filtered.sort((a, b) => {
    if (sortBy === 'newest') {
      return (b.year || 0) - (a.year || 0);
    }
    if (sortBy === 'oldest') {
      return (a.year || 0) - (b.year || 0);
    }
    if (sortBy === 'alphabetical') {
      return (a.title || '').localeCompare(b.title || '');
    }
    // relevance (default when searching, otherwise newest-first or featured order)
    if (hasActiveSearch && (b._score || 0) !== (a._score || 0)) {
      return (b._score || 0) - (a._score || 0);
    }
    return (b.year || 0) - (a.year || 0);
  });

  return filtered;
}

/**
 * Derive available filter facets dynamically from a case list.
 */
export function extractFilterFacets(cases = []) {
  const courts = Array.from(new Set(cases.map((c) => c.court).filter(Boolean))).sort();

  const articlesSet = new Set();
  cases.forEach((c) => {
    (c.constitutionalArticles || []).forEach((a) => {
      // Group base articles for cleaner dropdowns while keeping full strings
      articlesSet.add(a);
    });
  });
  const articles = Array.from(articlesSet).sort((a, b) => {
    const numA = parseInt(a.replace(/\D+/g, ''), 10) || 9999;
    const numB = parseInt(b.replace(/\D+/g, ''), 10) || 9999;
    if (numA !== numB) return numA - numB;
    return a.localeCompare(b);
  });

  const principlesSet = new Set();
  cases.forEach((c) => {
    (c.legalPrinciples || []).forEach((p) => principlesSet.add(p));
  });
  const principles = Array.from(principlesSet).sort();

  const caseTypes = Array.from(
    new Set(cases.map((c) => c.origin || 'Indian Judicial Decision'))
  ).sort();

  return { courts, articles, principles, caseTypes };
}
