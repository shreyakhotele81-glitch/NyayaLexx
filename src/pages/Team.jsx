import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import TeamPhotoCard from '../components/TeamCard';

// Row 1 (3 people — Member 2 in center)
const ROW1 = [
  { name: 'Member 1', image: '/images/team/abc.png' },
  { name: 'Member 2', image: '/images/team/abc.png' },
  { name: 'Member 3', image: '/images/team/abc.png' },
];

// Row 2 (2 people)
const ROW2 = [
  { name: 'Member 4', image: '/images/team/abc.png' },
  { name: 'Member 5', image: '/images/team/abc.png' },
];

export default function Team() {
  useEffect(() => {
    document.title = "Our Team | India's Landmark Cases";
  }, []);

  return (
    <div>
      <HeroSection
        compact
        eyebrow="The People Behind the Project"
        title="Meet the Team"
        subtitle="The researchers, designers, and contributors who brought India's Landmark Cases to life."
        image="/images/legal-archive-about.jpg"
      />

      <section className="section-ivory py-20 sm:py-28">
        <div className="editorial-container">

          {/* Section header */}
          <div className="text-center mb-16 sm:mb-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark mb-3">
              Our Contributors
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy font-semibold mb-5">
              People Behind the Archive
            </h2>
            <div className="h-px w-20 bg-gold mx-auto" />
          </div>

          {/* Row 1 — 3 members, Member 2 center */}
          <div className="flex flex-wrap justify-center gap-10 sm:gap-14 mb-14 sm:mb-16">
            {ROW1.map((member) => (
              <TeamPhotoCard
                key={member.name}
                name={member.name}
                image={member.image}
              />
            ))}
          </div>

          {/* Decorative separator */}
          <div className="flex items-center justify-center gap-4 mb-14 sm:mb-16">
            <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent to-gold/40" />
            <div className="w-1.5 h-1.5 bg-gold rotate-45 shrink-0" />
            <div className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent to-gold/40" />
          </div>

          {/* Row 2 — 2 members */}
          <div className="flex flex-wrap justify-center gap-10 sm:gap-14">
            {ROW2.map((member) => (
              <TeamPhotoCard
                key={member.name}
                name={member.name}
                image={member.image}
              />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 bg-navy text-white p-8 sm:p-12 border border-gold/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_8px_40px_rgba(16,28,44,0.18)]">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold">
                Interested in Academic Collaboration?
              </h3>
              <p className="text-sm text-white/65 mt-2">
                Submit case suggestions, citation corrections, or research notes through our contact page.
              </p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">
              Contact the Editorial Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
