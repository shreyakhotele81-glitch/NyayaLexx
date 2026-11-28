import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { saveDemoRegistration } from '../utils/storage';

export default function SignupModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedEntry, setSubmittedEntry] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    const nameTrimmed = form.fullName.trim();
    const mobileClean = form.mobile.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '');
    const emailTrimmed = form.email.trim();

    if (!nameTrimmed || nameTrimmed.length < 2) {
      nextErrors.fullName = 'Please enter your full name (minimum 2 characters).';
    }
    if (!/^[6-9]\d{9}$/.test(mobileClean)) {
      nextErrors.mobile =
        'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const saved = saveDemoRegistration({
      fullName: form.fullName.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
    });
    setSubmittedEntry(saved);
    setForm({ fullName: '', mobile: '', email: '' });
    setErrors({});
  };

  const handleResetAndClose = () => {
    setSubmittedEntry(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 backdrop-blur-sm p-4"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="signup-modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-ivory border border-gold/40 shadow-2xl p-7 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close registration modal"
          className="absolute top-5 right-5 p-1.5 text-charcoal/60 hover:text-navy transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-dark font-semibold mb-1">
            Academic Community
          </p>
          <h2 id="signup-modal-title" className="font-serif text-2xl sm:text-3xl text-navy font-semibold">
            Join the Legal Archive
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-2">
            Register your details to be part of our legal knowledge community.
          </p>
        </div>

        <div className="mb-6 border-l-2 border-gold p-3.5 flex items-start gap-2.5 text-xs" style={{ backgroundColor: "var(--bg-inset)", color: "var(--text-muted)" }}>
          <Info className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
          <span>
            <strong>Demonstration Notice:</strong> This is a frontend-only demonstration registration
            form. No real user account or authentication is created; details are stored temporarily
            in your browser&apos;s <code className="text-navy font-medium">localStorage</code>.
          </span>
        </div>

        {submittedEntry ? (
          <div className="editorial-card border border-gold/40 p-6 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
            <div>
              <h3 className="font-serif text-xl text-navy font-semibold">
                Registration Recorded (Demo)
              </h3>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                Thank you, <strong>{submittedEntry.fullName}</strong>. Your interest details have
                been saved locally in this browser session.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSubmittedEntry(null)}
                className="btn-outline-navy"
              >
                Register Another
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="btn-primary"
              >
                Return to Archive
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="signup-fullname"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy mb-1.5"
              >
                Full Name <span className="text-red-700">*</span>
              </label>
              <input
                id="signup-fullname"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="e.g., Aarav Sharma"
                className="w-full px-4 py-3 text-sm focus:outline-none" style={{ backgroundColor: "var(--input-bg)", border: "1px solid var(--border-soft)", color: "var(--text-primary)" }}
                required
              />
              {errors.fullName && (
                <p className="text-xs text-red-700 mt-1.5" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-mobile"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy mb-1.5"
              >
                Mobile Number (India) <span className="text-red-700">*</span>
              </label>
              <input
                id="signup-mobile"
                type="tel"
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="e.g., +91 98765 43210"
                className="w-full px-4 py-3 text-sm focus:outline-none" style={{ backgroundColor: "var(--input-bg)", border: "1px solid var(--border-soft)", color: "var(--text-primary)" }}
                required
              />
              {errors.mobile && (
                <p className="text-xs text-red-700 mt-1.5" role="alert">
                  {errors.mobile}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-navy mb-1.5"
              >
                Email Address <span className="text-red-700">*</span>
              </label>
              <input
                id="signup-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="e.g., student@lawuniversity.edu"
                className="w-full px-4 py-3 text-sm focus:outline-none" style={{ backgroundColor: "var(--input-bg)", border: "1px solid var(--border-soft)", color: "var(--text-primary)" }}
                required
              />
              {errors.email && (
                <p className="text-xs text-red-700 mt-1.5" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <button type="submit" className="w-full btn-primary py-3.5">
              SUBMIT DETAILS
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
