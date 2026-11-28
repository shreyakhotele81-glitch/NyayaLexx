import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ExternalLink, Mail, MapPin } from 'lucide-react';
import { BrandLogo } from './Navbar';
import LegalPolicyModal from './LegalPolicyModal';

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState(null);

  return (
    <footer className="bg-navy-deep text-white/85 border-t border-gold/25 no-print">
      <div className="editorial-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <BrandLogo className="w-8 h-8" />
              <div>
                <p className="font-serif text-base font-semibold tracking-[0.1em] text-white uppercase">
                  India&apos;s Landmark Cases
                </p>
                <p className="text-[10px] tracking-[0.2em] text-gold uppercase">
                  Digital Judicial Archive
                </p>
              </div>
            </Link>
            <p className="text-sm text-slate-secondary leading-relaxed">
              An academic legal research platform documenting influential Supreme Court, High Court,
              and foundational common-law and international decisions shaping Indian jurisprudence.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-[0.14em] text-gold mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold transition-colors">
                  About Project
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-gold transition-colors">
                  Explore Cases
                </Link>
              </li>
              <li>
                <Link to="/subjects" className="hover:text-gold transition-colors">
                  Legal Subjects
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-gold transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/bookmarks" className="hover:text-gold transition-colors">
                  Saved Bookmarks
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Legal Subjects */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-[0.14em] text-gold mb-5">
              Featured Legal Subjects
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/subjects/constitutional-law"
                  className="hover:text-gold transition-colors"
                >
                  Constitutional Law
                </Link>
              </li>
              <li>
                <Link
                  to="/subjects/code-of-criminal-procedure"
                  className="hover:text-gold transition-colors"
                >
                  Code of Criminal Procedure (CrPC)
                </Link>
              </li>
              <li>
                <Link to="/subjects/company-law" className="hover:text-gold transition-colors">
                  Company Law
                </Link>
              </li>
              <li>
                <Link to="/subjects/law-of-torts" className="hover:text-gold transition-colors">
                  Law of Torts
                </Link>
              </li>
              <li>
                <Link
                  to="/subjects/insolvency-and-bankruptcy-code"
                  className="hover:text-gold transition-colors"
                >
                  Insolvency &amp; Bankruptcy Code (IBC)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Official Sources */}
          <div>
            <h3 className="font-serif text-sm uppercase tracking-[0.14em] text-gold mb-5">
              Contact &amp; Sources
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>archive.editorial@institution-example.edu</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Academic Legal Research Cell, Faculty of Law (Placeholder)</span>
              </li>
              <li className="pt-2">
                <p className="text-[11px] uppercase tracking-[0.12em] text-gold/85 mb-2">
                  Official Repositories
                </p>
                <div className="flex flex-wrap gap-3 text-xs">
                  <a
                    href="https://www.sci.gov.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                  >
                    SCI Portal <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://www.indiacode.nic.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                  >
                    India Code <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://indiankanoon.org/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                  >
                    Indian Kanoon <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Academic Disclaimer Box */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="bg-navy/70 border border-gold/20 p-5 flex items-start gap-3.5">
            <BookOpen className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <p className="text-xs text-slate-secondary leading-relaxed">
              <strong className="text-white/90 font-semibold uppercase tracking-[0.08em] mr-1.5">
                Academic Disclaimer:
              </strong>
              The information provided on this website is intended for academic and informational
              purposes only. Case summaries are not substitutes for original judicial decisions or
              professional legal advice. Users are encouraged to consult official judicial records
              and authoritative legal sources.
            </p>
          </div>
        </div>

        {/* Copyright & Policy Links */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-secondary">
          <p>&copy; 2026 India&apos;s Landmark Cases. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActivePolicy('privacy')}
              className="hover:text-gold transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('disclaimer')}
              className="hover:text-gold transition-colors"
            >
              Disclaimer
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('terms')}
              className="hover:text-gold transition-colors"
            >
              Terms of Use
            </button>
          </div>
        </div>
      </div>

      {activePolicy && (
        <LegalPolicyModal policyKey={activePolicy} onClose={() => setActivePolicy(null)} />
      )}
    </footer>
  );
}
