import React from 'react';
import { Search, X } from 'lucide-react';

const DEFAULT_SUGGESTIONS = [
  'Article 14',
  'Article 21',
  'Article 19',
  'Basic Structure',
  'Right to Privacy',
  'Natural Justice',
  'Section 377',
  'Environmental Protection',
  'D.K. Basu',
  'Justice D.Y. Chandrachud',
];

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  onClear,
  placeholder = 'Search across cases, constitutional articles (e.g., Art. 14), principles, judges, citations...',
  suggestions = DEFAULT_SUGGESTIONS,
  buttonLabel = 'Search Archive',
  dark = false,
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(value);
  };

  const handleSuggestionClick = (term) => {
    onChange(term);
    if (onSubmit) onSubmit(term);
  };

  return (
    <div className="w-full">
      <form onSubmit={handleFormSubmit} role="search" className="relative flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search
            className={`w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none ${
              dark ? 'text-gold' : 'text-navy/50'
            }`}
          />
          <input
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className={`w-full pl-12 pr-11 py-4 text-sm sm:text-base transition-colors focus:outline-none ${
              dark
                ? 'bg-navy-light/80 border border-gold/40 text-white placeholder:text-white/50 focus:border-gold'
                : 'bg-white border border-navy/20 text-charcoal placeholder:text-charcoal/45 focus:border-gold shadow-editorial'
            }`}
          />
          {value && (
            <button
              type="button"
              onClick={() => {
                onChange('');
                if (onClear) onClear();
              }}
              aria-label="Clear search"
              className={`absolute right-3 top-1/2 -translate-y-1/2 p-1.5 transition-colors ${
                dark ? 'text-white/60 hover:text-gold' : 'text-charcoal/45 hover:text-navy'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="btn-primary px-7 py-4 shrink-0"
        >
          {buttonLabel}
        </button>
      </form>

      {suggestions && suggestions.length > 0 && (
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span
            className={`text-[11px] uppercase tracking-[0.14em] font-semibold mr-1 ${
              dark ? 'text-gold/90' : 'text-charcoal/60'
            }`}
          >
            Try searching:
          </span>
          {suggestions.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => handleSuggestionClick(term)}
              className={`px-2.5 py-1 text-xs border transition-colors ${
                dark
                  ? 'border-white/20 text-white/85 hover:border-gold hover:text-gold bg-white/5'
                  : 'border-navy/15 text-navy bg-white hover:border-gold hover:bg-gold/10'
              }`}
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
