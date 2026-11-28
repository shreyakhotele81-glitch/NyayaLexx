import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import SubjectCard from '../components/SubjectCard';
import { LEGAL_SUBJECTS } from '../data/subjects';
import { getCasesBySubject } from '../data/cases';

export default function Subjects() {
  useEffect(() => {
    document.title = "Legal Subjects | India's Landmark Cases";
  }, []);

  return (
    <div>
      <HeroSection
        compact
        eyebrow="Subject-Wise Legal Index"
        title="Legal Subjects Directory"
        subtitle={`Browse all ${LEGAL_SUBJECTS.length} legal subjects curated across our three academic case-law compendiums.`}
        image="/images/supreme-court-hero.jpg"
      />

      <section className="section-ivory py-16 sm:py-20">
        <div className="editorial-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark mb-2">
                Complete Taxonomy
              </p>
              <h2 className="font-serif text-3xl text-navy font-semibold">
                {LEGAL_SUBJECTS.length} Curated Legal Subjects
              </h2>
            </div>
            <Link to="/explore" className="btn-outline-navy shrink-0">
              Global Search Across Subjects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {LEGAL_SUBJECTS.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                caseCount={getCasesBySubject(subject.name).length}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
