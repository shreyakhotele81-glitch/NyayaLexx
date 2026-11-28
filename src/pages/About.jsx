import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, Target } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import TeamPhotoCard from '../components/TeamCard';

const ALL_TEAM = [
  { name: 'Aastha Chauhan',     image: '/images/team/Aastha Chauhan.png' },
  { name: 'Shreya Khotele',     image: '/images/team/Shreya Khotele.png' },
  { name: 'Khushi Gupta',       image: '/images/team/Khushi Gupta.png' },
  { name: 'Aastha Shrivastava', image: '/images/team/Aastha Shrivastava.png' },
  { name: 'Sanjana Parihar',    image: '/images/team/Sanjana Parihar.png' },
];

const MISSION_POINTS = [
  'Document important judicial precedents across core public, procedural, commercial, and international legal subjects.',
  'Explain complex judgments in clear, structured, and academically accurate language.',
  'Highlight the evolution of constitutional principles, statutory interpretation, and doctrinal tests.',
  'Help law students, researchers, and legal practitioners explore legal history through multi-field search.',
  'Connect judicial decisions with their broader social, legislative, and long-term legal impact.',
];

export default function About() {
  useEffect(() => {
    document.title = "About the Project | India's Landmark Cases";
  }, []);

  return (
    <div>
      <HeroSection
        compact
        eyebrow="About the Initiative"
        title="Preserving India's Judicial Legacy"
        subtitle="A platform dedicated to documenting the cases that changed the course of Indian law."
        image="/images/legal-archive-about.jpg"
      />

      {/* About the Initiative */}
      <section className="section-ivory py-16 sm:py-20 border-b border-navy/10">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Academic Legal Knowledge Platform
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy font-semibold leading-tight">
              An Accessible Digital Archive for Legal Research &amp; Education
            </h2>
            <div className="gold-rule w-28" />
            <p className="text-base text-[var(--text-primary)]/80 leading-relaxed">
              <strong>India&apos;s Landmark Cases</strong> is an academic initiative that brings
              together significant judicial decisions from diverse branches of Indian and
              comparative law—from Constitutional Law and Criminal Procedure to Insolvency,
              Contracts, Environmental Law, IPR, Taxation, and Public International Law.
            </p>
            <p className="text-base text-[var(--text-primary)]/80 leading-relaxed">
              The platform aims to make legal history accessible to students, researchers, legal
              practitioners, and anyone seeking to understand how Indian law has evolved through
              reasoned adjudication, distinguishing majority ratio decidendi, dissenting voices,
              and subsequent statutory developments.
            </p>
            <div className="pt-2">
              <Link to="/explore" className="btn-primary">
                Explore the Case Archive
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-gold/40 bg-white p-3 shadow-editorial">
              <img
                src="/images/legal-archive-about.jpg"
                alt="Legal research archive desk with volumes and scales of justice"
                className="w-full h-72 object-cover"
              />
              <p className="text-xs text-slate-secondary mt-3 px-1">
                Editorial research workspace dedicated to structured case-law study and doctrinal indexing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-white py-16 sm:py-20 border-b border-navy/10">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Vision */}
          <div className="lg:col-span-5 bg-navy text-white p-8 sm:p-10 border border-gold/30 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 border border-gold/50 flex items-center justify-center text-gold mb-6">
                <Eye className="w-5 h-5" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-2">
                Our Vision
              </p>
              <blockquote className="font-serif text-2xl sm:text-3xl leading-snug text-white">
                &ldquo;To create an accessible and structured digital archive of India&apos;s most
                influential judicial decisions.&rdquo;
              </blockquote>
            </div>
            <p className="text-xs text-slate-secondary mt-8 pt-4 border-t border-white/15">
              Grounded in verified citations, ratio decidendi clarity, and statutory cross-referencing.
            </p>
          </div>

          {/* Mission */}
          <div className="lg:col-span-7 bg-ivory/70 border border-navy/10 p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-5 h-5 text-gold-dark" />
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Our Mission
              </p>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-navy font-semibold mb-6">
              Editorial Standards &amp; Academic Purpose
            </h3>
            <ul className="space-y-4">
              {MISSION_POINTS.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* People Behind the Project */}
      <section className="section-ivory py-20 sm:py-24">
        <div className="editorial-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark mb-2">
                Project Contributors
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy font-semibold">
                People Behind the Project
              </h2>
              <div className="h-px w-20 bg-gradient-to-r from-gold/80 via-gold/40 to-transparent mt-4" />
            </div>
            <Link to="/team" className="btn-outline-navy shrink-0">
              View Full Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Row 1 — 3 members, Shreya center */}
          <div className="flex flex-wrap justify-center gap-10 sm:gap-14 mb-14">
            {ALL_TEAM.slice(0, 3).map((m) => (
              <TeamPhotoCard key={m.name} name={m.name} image={m.image} />
            ))}
          </div>

          {/* Separator */}
          <div className="flex items-center justify-center gap-4 mb-14">
            <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent to-gold/40" />
            <div className="w-1.5 h-1.5 bg-gold rotate-45 shrink-0" />
            <div className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent to-gold/40" />
          </div>

          {/* Row 2 — 2 members */}
          <div className="flex flex-wrap justify-center gap-10 sm:gap-14">
            {ALL_TEAM.slice(3).map((m) => (
              <TeamPhotoCard key={m.name} name={m.name} image={m.image} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
