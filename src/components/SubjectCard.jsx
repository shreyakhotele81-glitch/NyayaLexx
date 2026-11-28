import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  ClipboardCheck,
  FileSignature,
  Gavel,
  Globe2,
  Handshake,
  Home,
  Landmark,
  Lightbulb,
  Receipt,
  Scale,
  ScrollText,
  ShieldAlert,
  Trees,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  Scale,
  Gavel,
  FileSignature,
  ShieldAlert,
  Building2,
  Landmark,
  Users,
  Home,
  BookOpen,
  ClipboardCheck,
  Briefcase,
  Handshake,
  Globe2,
  Trees,
  ScrollText,
  Lightbulb,
  Receipt,
};

export default function SubjectCard({ subject, caseCount }) {
  const Icon = ICON_MAP[subject.icon] || Scale;

  return (
    <Link
      to={`/subjects/${subject.slug}`}
      className="editorial-card p-7 flex flex-col justify-between group"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-11 h-11 border border-gold/40 flex items-center justify-center group-hover:bg-navy group-hover:text-gold transition-colors duration-300" style={{ backgroundColor: "var(--bg-inset)", color: "var(--text-primary)" }}>
            <Icon className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark px-2.5 py-1 border border-gold/25" style={{ backgroundColor: "var(--bg-inset)" }}>
            {caseCount} {caseCount === 1 ? 'Case' : 'Cases'}
          </span>
        </div>

        <h3 className="font-serif text-xl font-semibold mb-2.5 group-hover:text-gold-dark transition-colors" style={{ color: "var(--text-primary)" }}>
          {subject.name}
        </h3>

        <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">
          {subject.description}
        </p>
      </div>

      <div className="pt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.13em] group-hover:text-gold-dark transition-colors" style={{ borderTop: "1px solid var(--border-soft)", color: "var(--text-primary)" }}>
        <span>Explore Subject</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
