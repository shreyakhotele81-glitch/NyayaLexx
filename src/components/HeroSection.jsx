import React from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import BackButton from './BackButton';

export default function HeroSection({
  eyebrow,
  title,
  punchline,
  subtitle,
  image = '/images/supreme-court-hero.jpg',
  children,
  showScrollIndicator = false,
  compact = false,
}) {
  return (
    <section
      className={`relative overflow-hidden bg-navy text-white ${
        compact ? 'pt-32 pb-16 sm:pt-36 sm:pb-20' : 'min-h-[92vh] flex items-center pt-24 pb-16'
      }`}
    >
      {/* Background Architectural Photograph */}
      <div
        className="absolute inset-0 bg-cover bg-center grayscale-[20%] contrast-[1.08] scale-[1.03] transition-transform duration-[8s] ease-out"
        style={{ backgroundImage: `url('${image}')` }}
        aria-hidden="true"
      />
      {/* Deep cinematic overlay — left-weighted for text legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy-deep/90 via-navy/85 to-navy/95"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy/60 to-navy/20"
        aria-hidden="true"
      />
      {/* Top vignette line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" aria-hidden="true" />

      <div className="relative z-10 editorial-container w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className={compact ? 'max-w-4xl' : 'max-w-3xl'}
        >
          <BackButton dark className="mb-5" />
          {eyebrow && (
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-gold" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                {eyebrow}
              </p>
            </div>
          )}

          <h1
            className={`font-serif font-semibold tracking-tight text-white leading-[1.06] ${
              compact ? 'text-3xl sm:text-5xl' : 'text-5xl sm:text-6xl lg:text-[76px]'
            }`}
          >
            {title}
          </h1>

          {punchline && (
            <p className="font-serif italic text-xl sm:text-2xl text-gold-light mt-6 leading-relaxed">
              {punchline}
            </p>
          )}

          {subtitle && (
            <p className="text-base sm:text-lg text-white/75 leading-relaxed mt-4 max-w-2xl">
              {subtitle}
            </p>
          )}

          {children && <div className="mt-9">{children}</div>}
        </motion.div>
      </div>

      {showScrollIndicator && (
        <a
          href="#introduction"
          aria-label="Scroll to introduction"
          className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-white/65 hover:text-gold transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.22em]">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-gold" />
        </a>
      )}
    </section>
  );
}
