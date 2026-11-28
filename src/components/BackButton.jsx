import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackButton({ dark = false, fallback = '/', className = '' }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fallback);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back to previous page"
      className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors no-print ${
        dark
          ? 'text-white/80 hover:text-gold'
          : 'text-[var(--text-muted)] hover:text-gold-dark'
      } ${className}`}
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      <span>Back</span>
    </button>
  );
}
