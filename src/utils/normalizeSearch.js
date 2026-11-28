/**
 * Search normalization utilities for India's Landmark Cases.
 * Normalizes punctuation, whitespace, Indian constitutional article notations
 * (e.g., "Art. 14", "article-14", "Article 14(1)"), and statutory section notations.
 */

const STOP_WORDS = new Set([
  'of',
  'the',
  'and',
  'in',
  'on',
  'for',
  'to',
  'a',
  'an',
  'v',
  'vs',
  'versus',
  'with',
  'by',
  'under',
]);

/**
 * Normalize article references such as:
 * "Art. 14", "Art 14", "Article-14", "article 19(1)(a)", "Art.21A" -> "article 14", "article 19(1)(a)", "article 21a"
 */
export function normalizeArticlesInText(text = '') {
  return String(text).replace(
    /\b(?:articles?|arts?)\s*\.?\s*[-:]?\s*(\d+[a-z]?(?:\s*\([0-9a-z]+\))*)/gi,
    (_, numPart) => {
      const compact = numPart.replace(/\s+/g, '').toLowerCase();
      return `article ${compact}`;
    }
  );
}

/**
 * Normalize statutory section references such as:
 * "Sec. 377", "S. 377", "Section-377", "Sec 302" -> "section 377", "section 302"
 */
export function normalizeSectionsInText(text = '') {
  return String(text).replace(
    /\b(?:sections?|secs?|s\.)\s*[-:]?\s*(\d+[a-z]?(?:\s*\([0-9a-z]+\))*)/gi,
    (_, numPart) => {
      const compact = numPart.replace(/\s+/g, '').toLowerCase();
      return `section ${compact}`;
    }
  );
}

/**
 * General text normalization: lowercases, normalizes articles/sections, strips punctuation
 * (while keeping parentheses inside article/section clauses readable when needed), and collapses spaces.
 */
export function normalizeSearchText(input = '') {
  if (input === null || input === undefined) return '';
  let text = String(input).toLowerCase().trim();
  text = normalizeArticlesInText(text);
  text = normalizeSectionsInText(text);
  // Replace dots in initials like "d.y." or "k.s." or "e.p." -> "d y", "k s"
  text = text.replace(/['’`]/g, '');
  text = text.replace(/[.,;:!?/\\|—–\-]+/g, ' ');
  text = text.replace(/\s+/g, ' ').trim();
  return text;
}

/**
 * Compact normalization removing spaces between single-letter initials as well,
 * so "DY Chandrachud" matches "D.Y. Chandrachud" or "D Y Chandrachud".
 */
export function normalizeCompact(input = '') {
  const norm = normalizeSearchText(input);
  // Collapse adjacent single letters like "d y" -> "dy", "k s" -> "ks", "d k" -> "dk"
  return norm.replace(/\b([a-z])\s+(?=[a-z]\b)/g, '$1');
}

/**
 * Extract structured constitutional article queries from a search string.
 * Returns array of objects: { raw, full: "article 19(1)(a)", base: "article 19", number: "19" }
 */
export function extractArticleQueries(query = '') {
  const normalized = normalizeArticlesInText(String(query).toLowerCase());
  const regex = /\barticle\s+(\d+[a-z]?)((?:\([0-9a-z]+\))*)/gi;
  const matches = [];
  let m;
  while ((m = regex.exec(normalized)) !== null) {
    const number = m[1].toLowerCase();
    const clause = (m[2] || '').toLowerCase();
    matches.push({
      full: `article ${number}${clause}`,
      base: `article ${number}`,
      number,
      clause,
    });
  }
  return matches;
}

/**
 * Extract structured section queries from a search string.
 * Returns array of objects: { full: "section 377", base: "section 377", number: "377" }
 */
export function extractSectionQueries(query = '') {
  const normalized = normalizeSectionsInText(String(query).toLowerCase());
  const regex = /\bsection\s+(\d+[a-z]?)((?:\([0-9a-z]+\))*)/gi;
  const matches = [];
  let m;
  while ((m = regex.exec(normalized)) !== null) {
    const number = m[1].toLowerCase();
    const clause = (m[2] || '').toLowerCase();
    matches.push({
      full: `section ${number}${clause}`,
      base: `section ${number}`,
      number,
      clause,
    });
  }
  return matches;
}

/**
 * Tokenize query into meaningful words, keeping numbers if not isolated stop words.
 */
export function tokenizeQuery(query = '') {
  const norm = normalizeSearchText(query);
  if (!norm) return [];
  const rawTokens = norm.split(' ').filter(Boolean);
  const meaningful = rawTokens.filter((t) => !STOP_WORDS.has(t));
  return meaningful.length > 0 ? meaningful : rawTokens;
}

export function escapeRegExp(str = '') {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
