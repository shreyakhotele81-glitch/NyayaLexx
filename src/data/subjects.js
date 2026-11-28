/**
 * Legal subjects derived strictly from the three project source compendiums:
 * - notes1.docx: Constitutional Law, Code of Criminal Procedure (CrPC), Indian Contract Act 1872, Law of Torts, Company Law, Insolvency and Bankruptcy Code (IBC)
 * - notes.docx: Family Law, Property Law, Jurisprudence, Administrative Law, Labour & Industrial Law, Alternative Dispute Resolution (ADR)
 * - notes2.docx: Public International Law, Environment Law, Interpretation of Statutes, Intellectual Property Rights, Taxation Law
 */
export const LEGAL_SUBJECTS = [
  {
    id: 'constitutional-law',
    slug: 'constitutional-law',
    name: 'Constitutional Law',
    shortName: 'Constitutional Law',
    icon: 'Scale',
    sourceCompendium: 'Compendium II · Core Public & Commercial Laws',
    description:
      'Foundational Supreme Court decisions on the Basic Structure doctrine, Fundamental Rights, Judicial Review, Federalism, and Constitutional Morality.',
    intro:
      'Constitutional Law decisions define the architecture of the Indian Republic—balancing Parliamentary amending power under Article 368 against the Basic Structure, and expanding Part III Fundamental Rights under Articles 14, 19, and 21.',
    suggestedQueries: ['Article 14', 'Article 21', 'Basic Structure', 'Right to Privacy', 'Section 377'],
  },
  {
    id: 'code-of-criminal-procedure',
    slug: 'code-of-criminal-procedure',
    name: 'Code of Criminal Procedure (CrPC)',
    shortName: 'Criminal Procedure (CrPC)',
    icon: 'Gavel',
    sourceCompendium: 'Compendium II · Core Public & Commercial Laws',
    description:
      'Landmark rulings governing mandatory FIR registration, custodial safeguards, anticipatory bail, remand limits, victim appeals, and maintenance.',
    intro:
      'Criminal Procedure jurisprudence balances investigative authority with constitutional protections under Articles 21 and 22—establishing mandatory arrest safeguards in D.K. Basu, FIR rules in Lalita Kumari, and victim compensation duties.',
    suggestedQueries: ['Article 21', 'D.K. Basu', 'Section 154', 'Section 125', 'Anticipatory Bail'],
  },
  {
    id: 'indian-contract-act-1872',
    slug: 'indian-contract-act-1872',
    name: 'Indian Contract Act, 1872',
    shortName: 'Contract Act, 1872',
    icon: 'FileSignature',
    sourceCompendium: 'Compendium II · Core Public & Commercial Laws',
    description:
      'Leading Indian and foundational common-law cases on offer and acceptance, consideration, minor capacity, privity, frustration, and damages.',
    intro:
      'Decisions under the Indian Contract Act, 1872 clarify the formation of agreements by post and telephone, third-party consideration, voidness of minor contracts, remoteness of damages, and frustration under Section 56.',
    suggestedQueries: ['Section 56', 'Mohori Bibee', 'Consideration', 'Privity', 'Invitation to Offer'],
  },
  {
    id: 'law-of-torts',
    slug: 'law-of-torts',
    name: 'Law of Torts',
    shortName: 'Law of Torts',
    icon: 'ShieldAlert',
    sourceCompendium: 'Compendium II · Core Public & Commercial Laws',
    description:
      'Essential tort precedents covering negligence, strict liability, damnum sine injuria, injuria sine damnum, nuisance, and sovereign immunity.',
    intro:
      'Tort Law jurisprudence traces foundational principles from English common law—such as the neighbour principle and strict liability—alongside Indian constitutional tort compensation and sovereign immunity developments.',
    suggestedQueries: ['Strict Liability', 'Negligence', 'Injuria Sine Damnum', 'Sovereign Immunity'],
  },
  {
    id: 'company-law',
    slug: 'company-law',
    name: 'Company Law',
    shortName: 'Company Law',
    icon: 'Building2',
    sourceCompendium: 'Compendium II · Core Public & Commercial Laws',
    description:
      'Key judgments on separate legal personality, corporate veil lifting, ultra vires, indoor management, oppression, absolute liability, and corporate crime.',
    intro:
      'Company Law cases establish the foundational doctrine of separate corporate personality, exceptions for piercing the corporate veil, shareholder democracy, governance disputes under Sections 241–242, and corporate criminal attribution.',
    suggestedQueries: ['Corporate Veil', 'Separate Legal Personality', 'Ultra Vires', 'Section 241'],
  },
  {
    id: 'insolvency-and-bankruptcy-code',
    slug: 'insolvency-and-bankruptcy-code',
    name: 'Insolvency and Bankruptcy Code (IBC)',
    shortName: 'Insolvency & Bankruptcy (IBC)',
    icon: 'Landmark',
    sourceCompendium: 'Compendium II · Core Public & Commercial Laws',
    description:
      'Landmark rulings on CIRP admission, Section 29A eligibility, CoC commercial wisdom, Section 32A immunity, cross-border protocols, and Article 14.',
    intro:
      'Insolvency and Bankruptcy Code jurisprudence shapes modern Indian corporate restructuring—upholding creditor classification under Article 14, affirming the commercial wisdom of the Committee of Creditors, and clarifying statutory priority.',
    suggestedQueries: ['Article 14', 'Commercial Wisdom', 'Section 238', 'Swiss Ribbons', 'Section 29A'],
  },
  {
    id: 'family-law',
    slug: 'family-law',
    name: 'Family Law',
    shortName: 'Family Law',
    icon: 'Users',
    sourceCompendium: 'Compendium I · Core Academic & Procedural Laws',
    description:
      'Influential judgments on secular maintenance, conversion and bigamy, maternal guardianship, instant triple talaq, and equal coparcenary rights.',
    intro:
      'Family Law judgments navigate personal laws and constitutional equality—securing maintenance rights, advancing maternal guardianship, invalidating talaq-e-biddat, and affirming daughters’ coparcenary rights by birth.',
    suggestedQueries: ['Article 14', 'Maintenance', 'Triple Talaq', 'Coparcenary', 'Shah Bano'],
  },
  {
    id: 'property-law',
    slug: 'property-law',
    name: 'Property Law',
    shortName: 'Property Law',
    icon: 'Home',
    sourceCompendium: 'Compendium I · Core Academic & Procedural Laws',
    description:
      'Leading cases on agreement to sell vs conveyance, settled possession, GPA/Will transfers, Article 300A, adverse possession, and eviction.',
    intro:
      'Property Law decisions clarify the Transfer of Property Act, 1882, protect settled possession against self-help, define constitutional safeguards under Article 300A, and resolve adverse possession litigation.',
    suggestedQueries: ['Article 300A', 'Adverse Possession', 'Section 54', 'Settled Possession'],
  },
  {
    id: 'jurisprudence',
    slug: 'jurisprudence',
    name: 'Jurisprudence',
    shortName: 'Jurisprudence',
    icon: 'BookOpen',
    sourceCompendium: 'Compendium I · Core Academic & Procedural Laws',
    description:
      'Foundational legal theory judgments examining constitutionalism, personal liberty, duty of care, necessity, legal personality, and privacy.',
    intro:
      'Jurisprudence cases examine the philosophical foundations of law—limited amending power, procedural fairness, common-law duty of care, moral limits of necessity, corporate legal personality, and human dignity.',
    suggestedQueries: ['Basic Structure', 'Natural Justice', 'Legal Personality', 'Right to Privacy'],
  },
  {
    id: 'administrative-law',
    slug: 'administrative-law',
    name: 'Administrative Law',
    shortName: 'Administrative Law',
    icon: 'ClipboardCheck',
    sourceCompendium: 'Compendium I · Core Academic & Procedural Laws',
    description:
      'Landmark rulings establishing audi alteram partem, the rule against bias, non-arbitrariness under Article 14, reasoned orders, and tender review.',
    intro:
      'Administrative Law decisions subject executive power to constitutional discipline—extending natural justice to administrative orders with civil consequences and defining judicial review over tenders and reasoned decisions.',
    suggestedQueries: ['Natural Justice', 'Article 14', 'Bias', 'Reasoned Orders', 'Judicial Review'],
  },
  {
    id: 'labour-and-industrial-law',
    slug: 'labour-and-industrial-law',
    name: 'Labour & Industrial Law',
    shortName: 'Labour & Industrial Law',
    icon: 'Briefcase',
    sourceCompendium: 'Compendium I · Core Academic & Procedural Laws',
    description:
      'Key judgments defining "industry", tribunal powers over dismissal, minimum wages under Article 23, bonded labour, and contract labour.',
    intro:
      'Labour and Industrial Law cases enforce worker dignity and statutory protections—linking underpayment of minimum wages to forced labour under Article 23 and examining real employer-employee control.',
    suggestedQueries: ['Article 23', 'Article 21', 'Industry', 'Contract Labour', 'Minimum Wages'],
  },
  {
    id: 'alternative-dispute-resolution',
    slug: 'alternative-dispute-resolution',
    name: 'Alternative Dispute Resolution (ADR)',
    shortName: 'ADR & Arbitration',
    icon: 'Handshake',
    sourceCompendium: 'Compendium I · Core Academic & Procedural Laws',
    description:
      'Pivotal decisions on seat vs venue, Part I applicability, public policy under Section 34, Section 89 CPC mediation, arbitrator eligibility, and arbitrability.',
    intro:
      'ADR and Arbitration jurisprudence traces India’s transition from Bhatia International to the seat-centric BALCO framework, clarifies court-referred settlement under Section 89 CPC, and establishes the Vidya Drolia arbitrability test.',
    suggestedQueries: ['Section 89', 'BALCO', 'Arbitrability', 'Public Policy', 'Section 34'],
  },
  {
    id: 'public-international-law',
    slug: 'public-international-law',
    name: 'Public International Law',
    shortName: 'Public International Law',
    icon: 'Globe2',
    sourceCompendium: 'Compendium III · International, Statutory & Specialized Digest',
    description:
      'Classic PCIJ and ICJ decisions on State jurisdiction, State responsibility, straight baselines, customary international law, use of force, and erga omnes.',
    intro:
      'Public International Law cases from the PCIJ and ICJ articulate foundational principles of State sovereignty, opinio juris, non-intervention, effective control, and obligations erga omnes.',
    suggestedQueries: ['ICJ', 'Opinio Juris', 'Erga Omnes', 'Use of Force', 'Lotus Principle'],
  },
  {
    id: 'environment-law',
    slug: 'environment-law',
    name: 'Environment Law',
    shortName: 'Environment Law',
    icon: 'Trees',
    sourceCompendium: 'Compendium III · International, Statutory & Specialized Digest',
    description:
      'Landmark rulings establishing transboundary harm responsibility, right to a clean environment, Absolute Liability, Polluter Pays, and Public Trust.',
    intro:
      'Environment Law jurisprudence blends international principles with Article 21 of the Indian Constitution—embedding the Precautionary Principle, Polluter Pays, Public Trust Doctrine, and Absolute Liability.',
    suggestedQueries: ['Environmental Protection', 'Article 21', 'Polluter Pays', 'Public Trust', 'Absolute Liability'],
  },
  {
    id: 'interpretation-of-statutes',
    slug: 'interpretation-of-statutes',
    name: 'Interpretation of Statutes',
    shortName: 'Interpretation of Statutes',
    icon: 'ScrollText',
    sourceCompendium: 'Compendium III · International, Statutory & Specialized Digest',
    description:
      'Classic canons of statutory construction: the Mischief Rule, Literal Rule, Golden Rule, parliamentary aids, and contextual interpretation.',
    intro:
      'Interpretation of Statutes decisions equip lawyers and courts with foundational interpretive canons—from Heydon’s Mischief Rule and the Golden Rule to contextual and purposive construction in Indian constitutional and regulatory law.',
    suggestedQueries: ['Mischief Rule', 'Literal Rule', 'Golden Rule', 'Hansard', 'Purposive'],
  },
  {
    id: 'intellectual-property-rights',
    slug: 'intellectual-property-rights',
    name: 'Intellectual Property Rights',
    shortName: 'Intellectual Property Rights',
    icon: 'Lightbulb',
    sourceCompendium: 'Compendium III · International, Statutory & Specialized Digest',
    description:
      'Seminal rulings on pharmaceutical evergreening under Section 3(d), copyright originality, idea-expression dichotomy, and trademark confusion.',
    intro:
      'Intellectual Property Rights decisions balance private innovation with public access—prohibiting patent evergreening in Novartis, defining "skill and judgment" in Eastern Book Company, and safeguarding pharmaceutical consumers.',
    suggestedQueries: ['Section 3(d)', 'Novartis', 'Copyright', 'Originality', 'Trademark'],
  },
  {
    id: 'taxation-law',
    slug: 'taxation-law',
    name: 'Taxation Law',
    shortName: 'Taxation Law',
    icon: 'Receipt',
    sourceCompendium: 'Compendium III · International, Statutory & Specialized Digest',
    description:
      'Major tax decisions on real income vs fair market value, tax avoidance, treaty shopping, indirect transfers, unjust enrichment, and GST federalism.',
    intro:
      'Taxation Law judgments clarify fiscal legality under Article 265, the distinction between tax planning and colourable evasion, treaty benefits under DTAAs, refund limits, and cooperative federalism in the GST Council.',
    suggestedQueries: ['Article 265', 'Vodafone', 'Unjust Enrichment', 'GST Council', 'DTAC'],
  },
];

export function getSubjectBySlug(slug) {
  return LEGAL_SUBJECTS.find((s) => s.slug === slug);
}

export function getSubjectByName(name) {
  return LEGAL_SUBJECTS.find(
    (s) => s.name.toLowerCase() === String(name || '').toLowerCase()
  );
}
