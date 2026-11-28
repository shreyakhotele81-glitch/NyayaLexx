import {
  normalizeSearchText,
  normalizeCompact,
  normalizeArticlesInText,
  normalizeSectionsInText,
  extractArticleQueries,
  extractSectionQueries,
  tokenizeQuery,
} from './normalizeSearch.js';

function articleEntryMatches(entryText, articleQuery) {
  const normEntry = normalizeArticlesInText(String(entryText).toLowerCase());
  const escapedFull = articleQuery.full.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const fullRegex = new RegExp(`\\b${escapedFull}(?![0-9a-z])`, 'i');
  if (fullRegex.test(normEntry)) return true;

  if (!articleQuery.clause) {
    const escapedBase = articleQuery.base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const baseRegex = new RegExp(`\\b${escapedBase}(?:\\(|(?![0-9a-z]))`, 'i');
    return baseRegex.test(normEntry);
  }
  return false;
}

function textContainsExplicitArticle(text, articleQuery) {
  if (!text) return false;
  const normText = normalizeArticlesInText(String(text).toLowerCase());
  const escapedBase = articleQuery.base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (articleQuery.clause) {
    const escapedFull = articleQuery.full.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escapedFull}(?![0-9a-z])`, 'i').test(normText);
  }
  return new RegExp(`\\b${escapedBase}(?:\\(|(?![0-9a-z]))`, 'i').test(normText);
}

function sectionEntryMatches(entryText, sectionQuery) {
  const normEntry = normalizeSectionsInText(String(entryText).toLowerCase());
  const escapedFull = sectionQuery.full.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const fullRegex = new RegExp(`\\b${escapedFull}(?![0-9a-z])`, 'i');
  if (fullRegex.test(normEntry)) return true;

  if (!sectionQuery.clause) {
    const escapedBase = sectionQuery.base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const baseRegex = new RegExp(`\\b${escapedBase}(?:\\(|(?![0-9a-z]))`, 'i');
    return baseRegex.test(normEntry);
  }
  return false;
}

function getCaseFieldTexts(caseItem) {
  const statutesText = (caseItem.statutes || [])
    .map((s) => `${s.name || ''} ${(s.provisions || []).join(' ')}`)
    .join(' ');

  return {
    title: caseItem.title || '',
    year: String(caseItem.year || ''),
    subject: caseItem.subject || '',
    court: caseItem.court || '',
    judges: (caseItem.judges || []).join(' '),
    citation: caseItem.citation || '',
    summary: caseItem.summary || '',
    background: caseItem.background || '',
    legalIssues: (caseItem.legalIssues || []).join(' '),
    petitionerArguments: (caseItem.petitionerArguments || []).join(' '),
    respondentArguments: (caseItem.respondentArguments || []).join(' '),
    judgment: caseItem.judgment || '',
    legalPrinciples: (caseItem.legalPrinciples || []).join(' '),
    constitutionalArticles: (caseItem.constitutionalArticles || []).join(' '),
    statutes: statutesText,
    impact: `${caseItem.constitutionalImpact || ''} ${caseItem.longTermImpact || ''}`,
    legalKeywords: (caseItem.legalKeywords || []).join(' '),
  };
}

export function scoreCaseMatch(caseItem, rawQuery) {
  const trimmed = String(rawQuery || '').trim();
  if (!trimmed) {
    return { score: 1, matchedFields: [] };
  }

  const normQuery = normalizeSearchText(trimmed);
  const compactQuery = normalizeCompact(trimmed);
  const articleQueries = extractArticleQueries(trimmed);
  const sectionQueries = extractSectionQueries(trimmed);
  const tokens = tokenizeQuery(trimmed);

  const strippedWithoutArticles = normalizeArticlesInText(trimmed.toLowerCase())
    .replace(/\barticle\s+\d+[a-z]?(?:\([0-9a-z]+\))*/gi, '')
    .replace(/[^a-z0-9]+/gi, '')
    .trim();
  const isPureArticleQuery = articleQueries.length > 0 && strippedWithoutArticles.length === 0;

  const strippedWithoutSections = normalizeSectionsInText(trimmed.toLowerCase())
    .replace(/\bsection\s+\d+[a-z]?(?:\([0-9a-z]+\))*/gi, '')
    .replace(/[^a-z0-9]+/gi, '')
    .trim();
  const isPureSectionQuery = sectionQueries.length > 0 && strippedWithoutSections.length === 0;

  const fields = getCaseFieldTexts(caseItem);
  let score = 0;
  const matchedFields = new Set();

  if (articleQueries.length > 0) {
    let allArticlesMatched = true;

    for (const aq of articleQueries) {
      let matchedThisArticle = false;

      for (const art of caseItem.constitutionalArticles || []) {
        if (articleEntryMatches(art, aq)) {
          score += 120;
          matchedFields.add('Constitutional Articles');
          matchedThisArticle = true;
        }
      }

      for (const st of caseItem.statutes || []) {
        for (const prov of st.provisions || []) {
          if (articleEntryMatches(prov, aq)) {
            score += 90;
            matchedFields.add('Statutes & Provisions');
            matchedThisArticle = true;
          }
        }
      }

      const textualFields = [
        ['Summary', fields.summary, 40],
        ['Legal Issues', fields.legalIssues, 45],
        ['Judgment', fields.judgment, 45],
        ['Legal Principles', fields.legalPrinciples, 60],
        ['Keywords', fields.legalKeywords, 70],
        ['Impact', fields.impact, 35],
      ];
      for (const [label, text, weight] of textualFields) {
        if (textContainsExplicitArticle(text, aq)) {
          score += weight;
          matchedFields.add(label);
          matchedThisArticle = true;
        }
      }

      if (!matchedThisArticle) {
        allArticlesMatched = false;
      }
    }

    if (isPureArticleQuery) {
      if (!allArticlesMatched) {
        return { score: 0, matchedFields: [] };
      }
      return { score, matchedFields: Array.from(matchedFields) };
    }
  }

  if (sectionQueries.length > 0) {
    let allSectionsMatched = true;

    for (const sq of sectionQueries) {
      let matchedThisSection = false;

      for (const st of caseItem.statutes || []) {
        const combined = `${st.name || ''} ${(st.provisions || []).join(' ')}`;
        if (sectionEntryMatches(combined, sq)) {
          score += 110;
          matchedFields.add('Statutes & Provisions');
          matchedThisSection = true;
        }
      }

      const textualFields = [
        ['Title', fields.title, 90],
        ['Summary', fields.summary, 50],
        ['Legal Issues', fields.legalIssues, 50],
        ['Judgment', fields.judgment, 50],
        ['Legal Principles', fields.legalPrinciples, 60],
        ['Keywords', fields.legalKeywords, 75],
        ['Background', fields.background, 35],
        ['Impact', fields.impact, 35],
      ];

      for (const [label, text, weight] of textualFields) {
        if (sectionEntryMatches(text, sq)) {
          score += weight;
          matchedFields.add(label);
          matchedThisSection = true;
        }
      }

      if (!matchedThisSection) {
        allSectionsMatched = false;
      }
    }

    if (isPureSectionQuery) {
      if (!allSectionsMatched) {
        return { score: 0, matchedFields: [] };
      }
      return { score, matchedFields: Array.from(matchedFields) };
    }
  }

  const fieldWeights = [
    { key: 'title', label: 'Case Name', weight: 140 },
    { key: 'constitutionalArticles', label: 'Constitutional Articles', weight: 105 },
    { key: 'legalPrinciples', label: 'Legal Principles', weight: 90 },
    { key: 'legalKeywords', label: 'Keywords', weight: 85 },
    { key: 'statutes', label: 'Statutes & Provisions', weight: 80 },
    { key: 'judges', label: 'Bench / Judges', weight: 75 },
    { key: 'subject', label: 'Legal Subject', weight: 65 },
    { key: 'citation', label: 'Citation', weight: 60 },
    { key: 'year', label: 'Year', weight: 55 },
    { key: 'summary', label: 'Summary', weight: 45 },
    { key: 'legalIssues', label: 'Legal Issues', weight: 40 },
    { key: 'judgment', label: 'Judgment', weight: 40 },
    { key: 'impact', label: 'Legal Impact', weight: 35 },
    { key: 'court', label: 'Court', weight: 30 },
    { key: 'background', label: 'Background & Facts', weight: 25 },
    { key: 'petitionerArguments', label: "Petitioner's Arguments", weight: 20 },
    { key: 'respondentArguments', label: "Respondent's Arguments", weight: 20 },
  ];

  const combinedNorm = normalizeCompact(Object.values(fields).join(' '));

  for (const fw of fieldWeights) {
    const fieldNorm = normalizeSearchText(fields[fw.key]);
    const fieldCompact = normalizeCompact(fields[fw.key]);
    if (!fieldNorm) continue;

    if (fieldNorm === normQuery || fieldCompact === compactQuery) {
      score += fw.weight * 2;
      matchedFields.add(fw.label);
    } else if (fieldNorm.includes(normQuery) || fieldCompact.includes(compactQuery)) {
      score += fw.weight;
      matchedFields.add(fw.label);
    }
  }

  if (tokens.length > 0) {
    // Collapse adjacent single-letter initials (e.g., "d y" -> "dy") before matching
    const compactTokens = normalizeCompact(trimmed)
      .split(' ')
      .filter((t) => t && !['of', 'the', 'and', 'in', 'on', 'for', 'to', 'a', 'an', 'v', 'vs', 'versus', 'with', 'by', 'under'].includes(t));
    const effectiveTokens = compactTokens.length > 0 ? compactTokens : tokens;
    let matchedTokenCount = 0;

    for (const tok of effectiveTokens) {
      const isShortOrNumeric = /^\d+$/.test(tok) || tok.length <= 2;
      const tokenMatched = isShortOrNumeric
        ? new RegExp(`\\b${tok}\\b`).test(combinedNorm)
        : combinedNorm.includes(tok);

      if (tokenMatched) {
        matchedTokenCount += 1;
      }
    }

    if (matchedTokenCount === effectiveTokens.length) {
      for (const fw of fieldWeights) {
        const fieldCompact = normalizeCompact(fields[fw.key]);
        if (!fieldCompact) continue;

        let fieldHits = 0;
        for (const tok of effectiveTokens) {
          const isShortOrNumeric = /^\d+$/.test(tok) || tok.length <= 2;
          const hit = isShortOrNumeric
            ? new RegExp(`\\b${tok}\\b`).test(fieldCompact)
            : fieldCompact.includes(tok);
          if (hit) fieldHits += 1;
        }
        if (fieldHits > 0) {
          score += Math.round((fw.weight * 0.45 * fieldHits) / effectiveTokens.length);
          matchedFields.add(fw.label);
        }
      }
    } else if (score === 0) {
      return { score: 0, matchedFields: [] };
    }
  }

  if (score === 0) {
    return { score: 0, matchedFields: [] };
  }

  return { score, matchedFields: Array.from(matchedFields) };
}

/**
 * Search across cases (globally or within a subject).
 * Deduplicates by canonicalKey/id so cross-listed cases never appear twice in global search.
 */
export function searchCases(cases = [], query = '', options = {}) {
  const { subject = '', deduplicateCanonical = !subject } = options;
  const trimmed = String(query || '').trim();

  const pool = subject
    ? cases.filter((c) => normalizeSearchText(c.subject) === normalizeSearchText(subject))
    : cases;

  if (!trimmed) {
    const seen = new Set();
    const list = [];
    for (const c of pool) {
      const dedupeKey = deduplicateCanonical ? c.canonicalKey || c.id : c.id;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      list.push({ ...c, _score: 0, _matchedFields: [] });
    }
    return list;
  }

  const bestByKey = new Map();

  for (const caseItem of pool) {
    const { score, matchedFields } = scoreCaseMatch(caseItem, trimmed);
    if (score > 0) {
      const dedupeKey = deduplicateCanonical ? caseItem.canonicalKey || caseItem.id : caseItem.id;
      const existing = bestByKey.get(dedupeKey);
      if (!existing || score > existing._score) {
        bestByKey.set(dedupeKey, {
          ...caseItem,
          _score: score,
          _matchedFields: matchedFields,
        });
      }
    }
  }

  const results = Array.from(bestByKey.values());

  results.sort((a, b) => {
    if (b._score !== a._score) return b._score - a._score;
    return (b.year || 0) - (a.year || 0);
  });

  return results;
}
