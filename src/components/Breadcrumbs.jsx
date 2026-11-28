import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items = [], dark = false }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.12em]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${dark ? 'text-gold/70' : 'text-navy/40'}`}
                />
              )}
              {isLast || !item.to ? (
                <span className={dark ? 'text-gold font-medium' : 'text-navy font-semibold'}>
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    dark
                      ? 'text-white/75 hover:text-gold'
                      : 'text-charcoal/65 hover:text-navy'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
