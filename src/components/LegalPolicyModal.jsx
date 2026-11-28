import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy (Frontend Demonstration)',
    body: [
      'India’s Landmark Cases operates strictly as a client-side academic frontend archive without any backend server or external tracking database.',
      'Bookmarks and demonstration registration or contact entries submitted on this website are stored solely inside your own browser’s localStorage and are never transmitted to an external server.',
      'You may clear your locally stored bookmarks or submissions at any time by clearing your browser storage or using the in-app clear actions.',
    ],
  },
  disclaimer: {
    title: 'Academic Legal Disclaimer',
    body: [
      'The information provided on this website is intended for academic and informational purposes only. Case summaries are not substitutes for original judicial decisions or professional legal advice.',
      'Users are encouraged to consult official judicial records and authoritative legal sources such as the Supreme Court of India eSCR portal, India Code, and official law reports.',
      'Where statutory frameworks have evolved (for example, replacement of the CrPC with the BNSS or IPC with the BNS), readers should verify the current legislative position before relying on historical citations.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    body: [
      'This digital archive is designed for legal education, academic reference, and structured research into judicial decisions.',
      'Users may bookmark, print, and cite summaries for non-commercial academic study while verifying primary text and paragraph references against official court publications.',
    ],
  },
};

export default function LegalPolicyModal({ policyKey, onClose }) {
  const policy = POLICIES[policyKey];

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!policy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-lg bg-ivory text-charcoal border border-gold/40 p-7 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-1 text-charcoal/60 hover:text-navy"
        >
          <X className="w-5 h-5" />
        </button>
        <p className="text-[11px] uppercase tracking-[0.18em] text-gold-dark font-semibold mb-1">
          Archive Governance
        </p>
        <h3 className="font-serif text-2xl text-navy font-semibold mb-4">{policy.title}</h3>
        <div className="space-y-3 text-sm text-[var(--text-primary)]/80 leading-relaxed">
          {policy.body.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
        <div className="mt-6 text-right">
          <button type="button" onClick={onClose} className="btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
