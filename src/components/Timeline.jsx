import React from 'react';

export default function Timeline({ events = [] }) {
  if (!events || events.length === 0) {
    return (
      <p className="text-sm text-charcoal/65 italic">Information to be added.</p>
    );
  }

  return (
    <ol className="relative border-l border-gold/50 ml-3 space-y-6 py-1">
      {events.map((item, idx) => (
        <li key={idx} className="ml-6 relative">
          <span
            className="absolute -left-[31px] top-1.5 w-3 h-3 bg-navy border-2 border-gold"
            aria-hidden="true"
          />
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark mb-1">
            {item.year}
          </span>
          <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
            {item.event}
          </p>
        </li>
      ))}
    </ol>
  );
}
