import React, { useState } from 'react';

// All photos are identical size — no featured/larger variant
export default function TeamPhotoCard({ name, image }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group flex flex-col items-center">
      {/* Photo Frame — fixed identical size for everyone */}
      <div
        className="relative overflow-hidden w-44 h-52 sm:w-48 sm:h-56
          border border-gold/50
          shadow-[0_12px_40px_rgba(16,28,44,0.14)]
          transition-all duration-500
          group-hover:border-gold
          group-hover:shadow-[0_0_0_3px_rgba(184,154,98,0.2),0_28px_64px_rgba(16,28,44,0.22)]
          group-hover:-translate-y-1"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        {/* Inner gold inset line */}
        <div className="absolute inset-[3px] border border-gold/20 z-10 pointer-events-none" />

        {!imgError ? (
          <img
            src={image}
            alt={name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center"
               style={{ backgroundColor: 'var(--bg-inset)' }}>
            <span className="font-serif text-3xl" style={{ color: 'var(--text-muted)' }}>
              {name.charAt(0)}
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10" />
      </div>

      {/* Name */}
      <div className="mt-4 text-center">
        <h3 className="font-serif text-base sm:text-lg font-semibold tracking-wide leading-tight"
            style={{ color: 'var(--text-primary)' }}>
          {name}
        </h3>
        <div className="mx-auto mt-2 h-px w-10 bg-gradient-to-r from-transparent via-gold/70 to-transparent
                        transition-all duration-300 group-hover:w-16" />
      </div>
    </div>
  );
}
