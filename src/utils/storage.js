/**
 * localStorage persistence helpers for demo functionality:
 * - Case bookmarks
 * - Demo community registration submissions
 * - Demo contact inquiries
 */

const BOOKMARKS_KEY = 'ilc_bookmarked_case_ids';
const REGISTRATIONS_KEY = 'ilc_demo_registrations';
const CONTACTS_KEY = 'ilc_demo_contact_submissions';

export function getBookmarkedIds() {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isCaseBookmarked(caseId) {
  return getBookmarkedIds().includes(caseId);
}

export function toggleCaseBookmark(caseId) {
  const current = getBookmarkedIds();
  const exists = current.includes(caseId);
  const next = exists ? current.filter((id) => id !== caseId) : [caseId, ...current];
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('ilc:bookmarks-changed', { detail: next }));
  } catch {
    // Ignore storage quota errors in demo mode
  }
  return !exists;
}

export function clearAllBookmarks() {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify([]));
    window.dispatchEvent(new CustomEvent('ilc:bookmarks-changed', { detail: [] }));
  } catch {
    // Ignore
  }
}

export function saveDemoRegistration(entry) {
  try {
    const raw = localStorage.getItem(REGISTRATIONS_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const next = [
      {
        ...entry,
        submittedAt: new Date().toISOString(),
        mode: 'demo-local-only',
      },
      ...(Array.isArray(existing) ? existing : []),
    ];
    localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(next));
    return next[0];
  } catch {
    return { ...entry, submittedAt: new Date().toISOString() };
  }
}

export function getDemoRegistrations() {
  try {
    const raw = localStorage.getItem(REGISTRATIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDemoContactSubmission(entry) {
  try {
    const raw = localStorage.getItem(CONTACTS_KEY);
    const existing = raw ? JSON.parse(raw) : [];
    const next = [
      {
        ...entry,
        submittedAt: new Date().toISOString(),
        mode: 'demo-local-only',
      },
      ...(Array.isArray(existing) ? existing : []),
    ];
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(next));
    return next[0];
  } catch {
    return { ...entry, submittedAt: new Date().toISOString() };
  }
}
