/**
 * Alternative Dispute Resolution (ADR) — 7 Landmark Judgments
 * Source: notes.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'India Code (Arbitration & Conciliation Act)', url: 'https://www.indiacode.nic.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const ADR_LAW_CASES = [
  {
    id: 'bhatia-international-2002-adr',
    canonicalKey: 'bhatia-international-2002',
    slug: 'bhatia-international-v-bulk-trading-sa-2002',
    title: 'Bhatia International v. Bulk Trading S.A.',
    year: 2002,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2002) 4 SCC 105',
    subject: 'Alternative Dispute Resolution (ADR)',
    judges: [],
    summary:
      'Historical turning point holding that Part I of the Arbitration and Conciliation Act, 1996 applied even to foreign-seated arbitrations unless expressly or impliedly excluded (later prospectively overruled by BALCO in 2012).',
    background:
      'In a foreign-seated international commercial arbitration, a party approached an Indian court seeking interim relief under Section 9 (Part I) of the 1996 Act.',
    legalIssues: [
      'Did Part I of the Arbitration and Conciliation Act, 1996 apply to foreign-seated arbitrations unless excluded by agreement?',
    ],
    petitionerArguments: ['Section 2(2) confined Part I strictly to arbitrations held in India.'],
    respondentArguments: ['Absent Part I application, parties lacked effective interim remedies in India for foreign arbitrations.'],
    judgment:
      'The Supreme Court held Part I could apply to foreign-seated arbitrations unless expressly or impliedly excluded. Historical Status: Prospectively overruled by the Constitution Bench in BALCO (2012).',
    legalPrinciples: ['Pre-BALCO Applicability of Part I to Foreign Arbitrations (Overruled Prospectively)'],
    constitutionalArticles: [],
    statutes: [
      { name: 'Arbitration and Conciliation Act, 1996', provisions: ['Part I and Part II', 'Section 2(2)', 'Section 9', 'Section 17'] },
    ],
    legalKeywords: ['Bhatia International', 'Part I Arbitration', 'Foreign Seated Arbitration', 'Section 9', 'Overruled by BALCO'],
    constitutionalImpact: 'Shaped a decade of Indian international arbitration jurisprudence prior to BALCO.',
    longTermImpact: 'Essential historical authority explaining why 2012 BALCO and 2015 amendments reshaped Section 2(2).',
    timeline: [
      { year: '2002', event: 'Supreme Court allows Part I remedies in foreign-seated arbitrations unless excluded.' },
      { year: '2012', event: 'Prospectively overruled by Constitution Bench in BALCO.' },
    ],
    relatedCases: ['balco-2012-adr', 'ongc-saw-pipes-2003-adr'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'ongc-saw-pipes-2003-adr',
    canonicalKey: 'ongc-saw-pipes-2003',
    slug: 'ongc-ltd-v-saw-pipes-ltd-2003',
    title: 'ONGC Ltd. v. Saw Pipes Ltd.',
    year: 2003,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2003) 5 SCC 705',
    subject: 'Alternative Dispute Resolution (ADR)',
    judges: [],
    summary:
      'Expanded Section 34 "public policy of India" review of domestic arbitral awards to include "patent illegality" (later narrowed and codified by Associate Builders, Ssangyong, and the 2015 Amendment).',
    background:
      'An arbitral award in a commercial pipe-supply dispute involving liquidated damages was challenged under Section 34 of the 1996 Act as contrary to public policy.',
    legalIssues: [
      'How broadly could courts review a domestic arbitral award under Section 34 for conflict with "public policy"?',
    ],
    petitionerArguments: ['An award violating substantive statutory provisions and contract terms is contrary to public policy.'],
    respondentArguments: ['Public policy under Section 34 should be narrowly construed like Renusagar.'],
    judgment:
      'The Supreme Court expanded public-policy scrutiny for domestic awards to encompass "patent illegality" (subsequently refined and restricted in Associate Builders, the 2015 Amendment Act, and Ssangyong Engineering).',
    legalPrinciples: ['Public Policy Ground under Section 34', 'Patent Illegality Doctrine (Subsequently Narrowed)'],
    constitutionalArticles: [],
    statutes: [{ name: 'Arbitration and Conciliation Act, 1996', provisions: ['Section 34'] }],
    legalKeywords: ['Public Policy', 'Patent Illegality', 'Section 34', 'ONGC v Saw Pipes', 'Arbitral Award'],
    constitutionalImpact: 'Catalysed statutory reform in the 2015 Arbitration Amendment limiting judicial interference.',
    longTermImpact: 'Must be read alongside Associate Builders, Ssangyong Engineering, and Section 34(2A).',
    timeline: [
      { year: '2003', event: 'Supreme Court recognises patent illegality under Section 34 public policy.' },
      { year: '2015', event: 'Arbitration Amendment narrows public policy and codifies Section 34(2A).' },
    ],
    relatedCases: ['bhatia-international-2002-adr', 'balco-2012-adr'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'salem-advocate-bar-2005-adr',
    canonicalKey: 'salem-advocate-bar-2005',
    slug: 'salem-advocate-bar-association-tamil-nadu-v-union-of-india-2005',
    title: 'Salem Advocate Bar Association, Tamil Nadu v. Union of India',
    year: 2005,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2005) 6 SCC 344',
    subject: 'Alternative Dispute Resolution (ADR)',
    judges: [],
    summary:
      'Upheld the 1999/2002 CPC amendments including Section 89 and endorsed committee-drafted model rules to operationalise court-annexed mediation, conciliation, and Lok Adalats.',
    background:
      'Lawyers challenged CPC amendments aimed at reducing court delays, particularly Section 89 promoting out-of-court settlement.',
    legalIssues: [
      'Were the CPC amendments valid and how should courts implement Section 89 ADR mechanisms effectively?',
    ],
    petitionerArguments: ['Certain CPC amendments and Section 89 mechanisms raised practical procedural concerns.'],
    respondentArguments: ['Reforms were constitutionally valid and essential to reduce backlog via ADR.'],
    judgment:
      'The Supreme Court upheld the CPC amendments, adopted the Justice Jagannadha Rao Committee model rules for ADR and mediation, and strengthened court-connected settlement procedures.',
    legalPrinciples: ['Constitutional Validity of Section 89 CPC', 'Institutionalisation of Court-Annexed Mediation & ADR'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Civil Procedure & ADR Statutes',
        provisions: ['CPC 1908 Section 89 & Order X Rules 1A–1C', 'Arbitration and Conciliation Act, 1996', 'Legal Services Authorities Act, 1987'],
      },
    ],
    legalKeywords: ['Section 89 CPC', 'Mediation', 'Court-Annexed ADR', 'Salem Bar Association', 'Lok Adalat'],
    constitutionalImpact: 'Launched structured mediation centres across Indian High Courts and district courts.',
    longTermImpact: 'Read alongside Afcons Infrastructure (2010) on operationalising Section 89.',
    timeline: [{ year: '2005', event: 'Supreme Court upholds Section 89 CPC and endorses ADR model rules.' }],
    relatedCases: ['afcons-infrastructure-2010-adr'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'afcons-infrastructure-2010-adr',
    canonicalKey: 'afcons-infrastructure-2010',
    slug: 'afcons-infrastructure-ltd-v-cherian-varkey-construction-2010',
    title: 'Afcons Infrastructure Ltd. v. Cherian Varkey Construction Co. (P) Ltd.',
    year: 2010,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2010) 8 SCC 24',
    subject: 'Alternative Dispute Resolution (ADR)',
    judges: [],
    summary:
      'Clarified Section 89 CPC procedure, classified disputes suitable vs unsuitable for ADR, and held that a court cannot compel arbitration under Section 89 without consent of all parties.',
    background:
      'A contractor sought reference to arbitration under Section 89 CPC despite the opposing party’s refusal and absence of any arbitration agreement.',
    legalIssues: [
      'How should Section 89 CPC operate, and can a civil court compel parties to arbitration without mutual consent?',
    ],
    petitionerArguments: ['Section 89 empowered courts to refer disputes to ADR even without unanimous consent.'],
    respondentArguments: ['Arbitration is fundamentally consensual and cannot be forced absent an agreement.'],
    judgment:
      'The Supreme Court clarified Section 89 procedure (fixing drafting anomalies), listed categories suitable/unsuitable for ADR, and ruled that arbitration under Section 89 requires consent of all parties—whereas mediation, Lok Adalat, or judicial settlement may be explored by court direction.',
    legalPrinciples: ['Party Consent Mandatory for Section 89 Arbitration', 'Categorisation of ADR-Suitable Disputes'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Civil Procedure & Arbitration',
        provisions: ['CPC 1908 Section 89 & Order X Rules 1A–1C', 'Arbitration and Conciliation Act, 1996'],
      },
    ],
    legalKeywords: ['Afcons Infrastructure', 'Section 89 CPC', 'Party Consent', 'Mediation', 'Arbitration Reference'],
    constitutionalImpact: 'Harmonised civil court case management with party autonomy in arbitration.',
    longTermImpact: 'Authoritative manual for Indian trial judges making ADR referrals under Section 89.',
    timeline: [{ year: '2010', event: 'Supreme Court clarifies Section 89 CPC and bars non-consensual arbitration referral.' }],
    relatedCases: ['salem-advocate-bar-2005-adr', 'vidya-drolia-2021-adr'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'balco-2012-adr',
    canonicalKey: 'balco-2012',
    slug: 'bharat-aluminium-co-v-kaiser-aluminium-technical-services-inc-balco-2012',
    title: 'Bharat Aluminium Co. v. Kaiser Aluminium Technical Services Inc. (BALCO)',
    year: 2012,
    date: '6 September 2012',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2012) 9 SCC 552',
    subject: 'Alternative Dispute Resolution (ADR)',
    judges: [],
    summary:
      'Constitution Bench overruled Bhatia International prospectively, establishing the territoriality and "juridical seat" principle: Part I of the 1996 Act applies solely to arbitrations seated in India.',
    background:
      'A five-judge Constitution Bench reconsidered Indian courts’ supervisory jurisdiction over foreign-seated arbitrations under Part I of the 1996 Act.',
    legalIssues: [
      'Does Part I apply to arbitrations seated outside India, and what legal significance attaches to the juridical seat?',
    ],
    petitionerArguments: ['Bhatia International enabled excessive Indian court interference in foreign-seated arbitrations.'],
    respondentArguments: ['Removing Part I access could leave parties without interim relief in India.'],
    judgment:
      'The Constitution Bench adopted territoriality: Part I applies only to arbitrations seated in India; foreign-seated arbitrations are governed by the law of the seat and Part II enforcement, operating prospectively (with later 2015 amendments restoring limited Section 9 access unless excluded).',
    legalPrinciples: ['Territoriality & Juridical Seat Principle', 'Part I Confined to India-Seated Arbitrations', 'Prospective Overruling of Bhatia'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Arbitration and Conciliation Act, 1996',
        provisions: ['Section 2(2)', 'Section 2(1)(e)', 'Section 9', 'Part II', '2015/2019 Amendments'],
      },
    ],
    legalKeywords: ['BALCO', 'Seat of Arbitration', 'Territoriality', 'Part I', 'Foreign Arbitration', 'Section 2(2)'],
    constitutionalImpact: 'Aligned Indian arbitration law with the UNCITRAL Model Law and global seat jurisprudence.',
    longTermImpact: 'Watershed decision transforming India into a seat-centric arbitration jurisdiction.',
    timeline: [
      { year: '2012', event: 'Constitution Bench prospectively overrules Bhatia International in BALCO.' },
      { year: '2015', event: 'Arbitration Amendment Act codifies BALCO and adds proviso for Section 9 interim relief.' },
    ],
    relatedCases: ['bhatia-international-2002-adr', 'vidya-drolia-2021-adr'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'trf-v-energo-2017-adr',
    canonicalKey: 'trf-v-energo-2017',
    slug: 'trf-ltd-v-energo-engineering-projects-ltd-2017',
    title: 'TRF Ltd. v. Energo Engineering Projects Ltd.',
    year: 2017,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2017) 8 SCC 377',
    subject: 'Alternative Dispute Resolution (ADR)',
    judges: [],
    summary:
      'Held that a person statutorily ineligible to act as an arbitrator under Section 12(5) read with the Seventh Schedule cannot nominate another person as sole arbitrator.',
    background:
      'An arbitration clause empowered a party’s Managing Director—himself ineligible under the 2015 Amendment’s Seventh Schedule—to nominate the sole arbitrator.',
    legalIssues: [
      'Can a person disqualified under Section 12(5) and the Seventh Schedule nominate another person to serve as arbitrator?',
    ],
    petitionerArguments: ['Once disqualified by law, the Managing Director’s power to nominate an arbitrator could not survive.'],
    respondentArguments: ['Ineligibility to sit personally did not bar nominating an independent third party.'],
    judgment:
      'The Supreme Court held that an ineligible person under Section 12(5) read with the Seventh Schedule cannot nominate another arbitrator: what one cannot do directly, one cannot do indirectly through a nominee.',
    legalPrinciples: ['Arbitrator Independence & Impartiality (Section 12(5))', 'Ineligible Person Cannot Nominate Sole Arbitrator'],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Arbitration and Conciliation Act, 1996',
        provisions: ['Section 11', 'Section 12(5)', 'Fifth Schedule', 'Seventh Schedule'],
      },
    ],
    legalKeywords: ['TRF v Energo', 'Section 12(5)', 'Seventh Schedule', 'Unilateral Appointment', 'Arbitrator Impartiality'],
    constitutionalImpact: 'Strengthened neutrality and fairness in domestic arbitration appointments.',
    longTermImpact: 'Read with Perkins Eastman Architects DPC v. HSCC (India) Ltd. against unilateral sole arbitrator appointments.',
    timeline: [{ year: '2017', event: 'Supreme Court bars ineligible officers from nominating sole arbitrators.' }],
    relatedCases: ['balco-2012-adr', 'vidya-drolia-2021-adr'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'vidya-drolia-2021-adr',
    canonicalKey: 'vidya-drolia-2021',
    slug: 'vidya-drolia-v-durga-trading-corporation-2021',
    title: 'Vidya Drolia v. Durga Trading Corporation',
    year: 2021,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(2021) 2 SCC 1',
    subject: 'Alternative Dispute Resolution (ADR)',
    judges: [],
    summary:
      'Formulated the authoritative fourfold test of non-arbitrability and clarified that courts at the Section 8/11 referral stage conduct only a limited prima facie review, leaving complex issues to the tribunal under kompetenz-kompetenz.',
    background:
      'A landlord-tenant dispute raised whether tenancy disputes under the Transfer of Property Act are arbitrable and how deeply courts should examine arbitrability at referral.',
    legalIssues: [
      'What disputes are non-arbitrable under Indian law, and what is the scope of court scrutiny at the Section 8/11 referral stage?',
    ],
    petitionerArguments: ['Tenancy disputes involved statutory or in rem protections unsuitable for arbitration.'],
    respondentArguments: ['Transfer of Property Act landlord-tenant claims are contractual in personam disputes and arbitrable.'],
    judgment:
      'The three-judge Bench formulated a fourfold non-arbitrability test (actions in rem, erga omnes third-party effects, inalienable sovereign/public interest functions, and express/implied statutory bar), held TPA tenancy disputes arbitrable unless governed by special rent-control statutes, and confirmed limited prima facie review at referral.',
    legalPrinciples: [
      'Fourfold Test of Non-Arbitrability',
      'Kompetenz-Kompetenz & Limited Prima Facie Referral Review (Sections 8 & 11)',
    ],
    constitutionalArticles: [],
    statutes: [
      {
        name: 'Arbitration and Conciliation Act, 1996',
        provisions: ['Section 8', 'Section 11', 'Section 16'],
      },
    ],
    legalKeywords: ['Vidya Drolia', 'Arbitrability', 'Fourfold Test', 'Kompetenz-Kompetenz', 'Section 11', 'Rights in Rem'],
    constitutionalImpact: 'Harmonised pro-arbitration referral policy with public-forum protections.',
    longTermImpact: 'Leading Indian authority on subject-matter arbitrability and referral-stage review.',
    timeline: [{ year: '2021', event: 'Supreme Court establishes the fourfold test for non-arbitrability.' }],
    relatedCases: ['afcons-infrastructure-2010-adr', 'balco-2012-adr'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];
