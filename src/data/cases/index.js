import { CONSTITUTIONAL_LAW_CASES } from './constitutionalLaw.js';
import { CRIMINAL_PROCEDURE_CASES } from './criminalProcedure.js';
import { CONTRACT_LAW_CASES } from './contractLaw.js';
import { LAW_OF_TORTS_CASES } from './lawOfTorts.js';
import { COMPANY_LAW_CASES } from './companyLaw.js';
import { INSOLVENCY_LAW_CASES } from './insolvencyLaw.js';
import { FAMILY_LAW_CASES } from './familyLaw.js';
import { PROPERTY_LAW_CASES } from './propertyLaw.js';
import { JURISPRUDENCE_CASES } from './jurisprudence.js';
import { ADMINISTRATIVE_LAW_CASES } from './administrativeLaw.js';
import { LABOUR_LAW_CASES } from './labourLaw.js';
import { ADR_LAW_CASES } from './adrLaw.js';
import { INTERNATIONAL_LAW_CASES } from './internationalLaw.js';
import { ENVIRONMENT_LAW_CASES } from './environmentLaw.js';
import { INTERPRETATION_STATUTES_CASES } from './interpretationOfStatutes.js';
import { INTELLECTUAL_PROPERTY_CASES } from './intellectualProperty.js';
import { TAXATION_LAW_CASES } from './taxationLaw.js';

const RAW_ENTRIES = [
  ...CONSTITUTIONAL_LAW_CASES,
  ...CRIMINAL_PROCEDURE_CASES,
  ...CONTRACT_LAW_CASES,
  ...LAW_OF_TORTS_CASES,
  ...COMPANY_LAW_CASES,
  ...INSOLVENCY_LAW_CASES,
  ...FAMILY_LAW_CASES,
  ...PROPERTY_LAW_CASES,
  ...JURISPRUDENCE_CASES,
  ...ADMINISTRATIVE_LAW_CASES,
  ...LABOUR_LAW_CASES,
  ...ADR_LAW_CASES,
  ...INTERNATIONAL_LAW_CASES,
  ...ENVIRONMENT_LAW_CASES,
  ...INTERPRETATION_STATUTES_CASES,
  ...INTELLECTUAL_PROPERTY_CASES,
  ...TAXATION_LAW_CASES,
];

// Map canonicalKey -> all subjects where the judgment is cross-listed across the 3 compendiums
const subjectsByCanonical = new Map();
for (const item of RAW_ENTRIES) {
  const key = item.canonicalKey || item.id;
  if (!subjectsByCanonical.has(key)) {
    subjectsByCanonical.set(key, []);
  }
  const list = subjectsByCanonical.get(key);
  if (!list.includes(item.subject)) {
    list.push(item.subject);
  }
}

export const ALL_CASE_ENTRIES = RAW_ENTRIES.map((item) => {
  const key = item.canonicalKey || item.id;
  return {
    ...item,
    crossListedSubjects: subjectsByCanonical.get(key) || [item.subject],
  };
});

// Unique canonical cases (for archive-wide counts & deduplicated featured lists)
const seenCanonical = new Set();
export const UNIQUE_CASES = [];
for (const item of ALL_CASE_ENTRIES) {
  const key = item.canonicalKey || item.id;
  if (!seenCanonical.has(key)) {
    seenCanonical.add(key);
    UNIQUE_CASES.push(item);
  }
}

export function getCaseBySlugOrId(slugOrId) {
  return (
    ALL_CASE_ENTRIES.find((c) => c.slug === slugOrId || c.id === slugOrId) ||
    null
  );
}

export function getCasesBySubject(subjectName) {
  return ALL_CASE_ENTRIES.filter(
    (c) => c.subject.toLowerCase() === String(subjectName || '').toLowerCase()
  );
}

export function getRelatedCasesForItem(caseItem) {
  if (!caseItem) return [];
  const ids = caseItem.relatedCases || [];
  const found = ids
    .map((id) => ALL_CASE_ENTRIES.find((c) => c.id === id || c.slug === id))
    .filter(Boolean);

  if (found.length >= 3) return found.slice(0, 4);

  // Fill remaining slots from the same subject if needed
  const sameSubject = ALL_CASE_ENTRIES.filter(
    (c) =>
      c.subject === caseItem.subject &&
      c.id !== caseItem.id &&
      !found.some((f) => f.canonicalKey === c.canonicalKey)
  );
  return [...found, ...sameSubject].slice(0, 4);
}

// 6 Featured Cases for Homepage (all verified present in Constitutional Law compendium)
export const FEATURED_CASE_IDS = [
  'kesavananda-bharati-1973-constitutional',
  'maneka-gandhi-1978-constitutional',
  'golaknath-1967-constitutional',
  'minerva-mills-1980-constitutional',
  'vishaka-1997-constitutional',
  'puttaswamy-2017-constitutional',
];

export function getFeaturedCases() {
  return FEATURED_CASE_IDS.map((id) => ALL_CASE_ENTRIES.find((c) => c.id === id)).filter(
    Boolean
  );
}
