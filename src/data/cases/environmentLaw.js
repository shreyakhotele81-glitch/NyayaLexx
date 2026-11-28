/**
 * Environment Law — 6 Landmark Judgments
 * Source: notes2.docx
 */

const OFFICIAL_SOURCES = [
  { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  { label: 'India Code (Environment Protection Act)', url: 'https://www.indiacode.nic.in/' },
  { label: 'Indian Kanoon (Search Judgments)', url: 'https://indiankanoon.org/' },
];

export const ENVIRONMENT_LAW_CASES = [
  {
    id: 'trail-smelter-1941-env',
    canonicalKey: 'trail-smelter-1941',
    slug: 'trail-smelter-arbitration-usa-v-canada-1938-1941',
    title: 'Trail Smelter Arbitration (USA v. Canada)',
    year: 1941,
    date: '',
    court: 'International Arbitral Tribunal',
    origin: 'International Arbitral Award',
    citation: '1938 and 1941 Arbitral Awards (3 UNRIAA 1905)',
    subject: 'Environment Law',
    judges: [],
    summary:
      'Foundational international environmental law award declaring that no State has the right to use or permit use of its territory in a way causing serious transboundary injury by fumes to another State’s territory.',
    background:
      'Sulphur dioxide fumes from a private smelter in Trail, British Columbia drifted south and damaged crops, forests, and land in Washington State, USA, leading to arbitration under a 1935 Convention.',
    legalIssues: [
      'Is a State internationally responsible for transboundary environmental harm caused by private industrial activities within its borders?',
    ],
    petitionerArguments: ['USA claimed damages and injunctive emissions control for cross-border crop and forest injury.'],
    respondentArguments: ['Smelter was privately owned and emissions were contested as to extent of liability.'],
    judgment:
      'The Tribunal awarded damages (1938) and established an emissions control regime (1941), holding no State may permit territory use causing serious transboundary injury by fumes established by clear and convincing evidence.',
    legalPrinciples: ['No Transboundary Environmental Harm Principle', 'State Responsibility & Polluter Pays Roots'],
    constitutionalArticles: [],
    statutes: [
      { name: 'International Instruments', provisions: ['1935 Trail Smelter Convention', 'Principle 21 Stockholm Declaration (1972)', 'Principle 2 Rio Declaration (1992)'] },
    ],
    legalKeywords: ['Transboundary Harm', 'Trail Smelter', 'Polluter Pays', 'Stockholm Declaration', 'Environmental Protection'],
    constitutionalImpact: 'Cornerstone international precedent cited in Stockholm and Rio Declarations.',
    longTermImpact: 'Foundational authority for cross-border environmental liability.',
    timeline: [
      { year: '1938', event: 'Tribunal awards damages for transboundary sulphur dioxide injury.' },
      { year: '1941', event: 'Tribunal articulates no-transboundary-harm rule and control regime.' },
    ],
    relatedCases: ['vellore-citizens-1996-env'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'rlek-doon-valley-1985-env',
    canonicalKey: 'rlek-doon-valley-1985',
    slug: 'rural-litigation-and-entitlement-kendra-v-state-of-uttar-pradesh-1985',
    title: 'Rural Litigation and Entitlement Kendra v. State of Uttar Pradesh (Doon Valley Case)',
    year: 1985,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1985 SC 652',
    subject: 'Environment Law',
    judges: [],
    summary:
      'India’s first major ecological-balance PIL: ordered closure of hazardous limestone quarries in the Mussoorie–Dehradun valley, balancing economic livelihood against the public’s right to a healthy environment.',
    background:
      'A voluntary organisation wrote to the Supreme Court complaining of reckless limestone quarrying causing deforestation, landslides, drying springs, and ecological damage in the Doon Valley.',
    legalIssues: [
      'Can courts order closure of mining operations to preserve ecological balance despite economic loss to lessees and workers?',
    ],
    petitionerArguments: ['Unchecked quarrying was irreversibly destroying fragile Himalayan ecology and water sources.'],
    respondentArguments: ['Mining leases were valid and closure would impact livelihoods and industrial supply.'],
    judgment:
      'Relying on expert committees, the Supreme Court closed high-risk mines while permitting others under strict conditions, balancing conservation with development and directing worker rehabilitation and reforestation.',
    legalPrinciples: ['Ecological Balance Over Unchecked Extraction', 'Environmental Public Interest Litigation & Expert Committees'],
    constitutionalArticles: ['Article 21', 'Article 32', 'Article 48A', 'Article 51A(g)'],
    statutes: [
      { name: 'Constitution & Environment Laws', provisions: ['Articles 21, 32, 48A, 51A(g)', 'Mines and Minerals (Development and Regulation) Act, 1957', 'Forest (Conservation) Act, 1980'] },
    ],
    legalKeywords: ['Doon Valley Case', 'Environmental Protection', 'Ecological Balance', 'Article 21', 'Article 48A', 'Article 51A(g)', 'PIL'],
    constitutionalImpact: 'Inaugurated environmental PIL and ecological balancing in India.',
    longTermImpact: 'Set the template for Supreme Court reliance on scientific expert committees.',
    timeline: [{ year: '1985', event: 'Supreme Court orders closure of hazardous Doon Valley limestone quarries.' }],
    relatedCases: ['subhash-kumar-1991-env', 'vellore-citizens-1996-env'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'subhash-kumar-1991-env',
    canonicalKey: 'subhash-kumar-1991',
    slug: 'subhash-kumar-v-state-of-bihar-1991',
    title: 'Subhash Kumar v. State of Bihar',
    year: 1991,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1991 SC 420',
    subject: 'Environment Law',
    judges: [],
    summary:
      'Expressly recognised that the Right to Life under Article 21 includes the right to enjoyment of pollution-free water and air, while cautioning that PIL under Article 32 must be bona fide rather than driven by personal rivalry.',
    background:
      'Subhash Kumar filed an Article 32 PIL alleging TISCO’s washery slurry polluted the Bokaro river. Respondents proved the petitioner had personal commercial motives in purchasing slurry.',
    legalIssues: [
      'Does Article 21 encompass the right to pollution-free air and water, and must PIL petitioners act bona fide?',
    ],
    petitionerArguments: ['Industrial slurry discharge impaired clean river water protected under Article 21.'],
    respondentArguments: ['Slurry was harmless sand/coal washings and the petition pursued personal commercial rivalry.'],
    judgment:
      'The Supreme Court held Article 21 includes the right to pollution-free water and air enforceable under Article 32, but dismissed the petition on the facts because it was motivated by personal interest rather than genuine public good.',
    legalPrinciples: ['Right to Pollution-Free Water and Air under Article 21', 'Bona Fide Requirement in Environmental PIL'],
    constitutionalArticles: ['Article 21', 'Article 32'],
    statutes: [
      { name: 'Pollution & Constitutional Laws', provisions: ['Article 21', 'Article 32', 'Water (Prevention and Control of Pollution) Act, 1974', 'Environment (Protection) Act, 1986'] },
    ],
    legalKeywords: ['Pollution Free Water and Air', 'Article 21', 'Environmental Protection', 'Bona Fide PIL', 'Subhash Kumar'],
    constitutionalImpact: 'Elevated clean air and water to enforceable Fundamental Rights under Article 21.',
    longTermImpact: 'Cited in virtually every Indian environmental petition alongside anti-abuse PIL safeguards.',
    timeline: [{ year: '1991', event: 'Supreme Court declares clean water and air part of Article 21.' }],
    relatedCases: ['rlek-doon-valley-1985-env', 'vellore-citizens-1996-env'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'mc-mehta-oleum-1987-env',
    canonicalKey: 'mc-mehta-oleum-1987',
    slug: 'm-c-mehta-v-union-of-india-oleum-gas-leak-1987-env',
    title: 'M.C. Mehta v. Union of India (Oleum Gas Leak Case)',
    year: 1987,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: 'AIR 1987 SC 1086; (1987) 1 SCC 395',
    subject: 'Environment Law',
    judges: [],
    summary:
      'Rejected Rylands v. Fletcher exceptions and forged India’s indigenous doctrine of Absolute Liability for hazardous industries, correlating compensation to enterprise capacity for deterrent effect.',
    background:
      'Shortly after Bhopal, oleum gas leaked in December 1985 from Shriram Foods and Fertilizer Industries in Delhi, killing one person and harming many. M.C. Mehta sought closure and compensation under Article 32.',
    legalIssues: [
      'What standard of liability governs enterprises engaged in hazardous or inherently dangerous activities, and does Rylands v. Fletcher apply?',
    ],
    petitionerArguments: ['Victims of industrial gas leaks cannot be defeated by technical common-law exceptions.'],
    respondentArguments: ['Rylands strict liability defences and private civil remedies should govern.'],
    judgment:
      'The Constitution Bench formulated Absolute Liability: hazardous enterprises owe an absolute, non-delegable duty to the community with zero Rylands exceptions, and compensation scales to the enterprise’s magnitude and financial capacity.',
    legalPrinciples: ['Doctrine of Absolute Liability', 'Enterprise-Capacity Compensation Standard', 'Article 32 Remedial Compensation'],
    constitutionalArticles: ['Article 21', 'Article 32'],
    statutes: [
      { name: 'Constitutional & Environmental Laws', provisions: ['Article 21', 'Article 32', 'Public Liability Insurance Act, 1991', 'Environment (Protection) Act, 1986'] },
    ],
    legalKeywords: ['Absolute Liability', 'Oleum Gas Leak', 'Environmental Protection', 'Article 21', 'Article 32', 'Rylands'],
    constitutionalImpact: 'Created an indigenous Indian environmental liability doctrine stronger than English strict liability.',
    longTermImpact: 'Directly led to the Public Liability Insurance Act, 1991 and NGT compensation standards.',
    timeline: [
      { year: '1985', event: 'Oleum gas leak occurs at Shriram plant in Delhi.' },
      { year: '1987', event: 'Constitution Bench establishes Absolute Liability.' },
    ],
    relatedCases: ['rylands-v-fletcher-1868-torts', 'vellore-citizens-1996-env', 'mc-mehta-kamal-nath-1997-env'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'vellore-citizens-1996-env',
    canonicalKey: 'vellore-citizens-1996',
    slug: 'vellore-citizens-welfare-forum-v-union-of-india-1996',
    title: "Vellore Citizens' Welfare Forum v. Union of India",
    year: 1996,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1996) 5 SCC 647',
    subject: 'Environment Law',
    judges: [],
    summary:
      'Formally incorporated Sustainable Development, the Precautionary Principle, Polluter Pays Principle, and reversed onus of proof into Indian domestic environmental law.',
    background:
      'Tanneries across Tamil Nadu discharged untreated chemical effluents into agricultural lands and the Palar River, contaminating groundwater and ruining farmland.',
    legalIssues: [
      'What legal principles govern the balance between industrial development and environmental protection in India?',
    ],
    petitionerArguments: ['Uncontrolled tannery effluents destroyed potable water and agricultural livelihoods.'],
    respondentArguments: ['Tanneries generated export revenue and employment.'],
    judgment:
      'The Supreme Court held Sustainable Development, Precautionary Principle, and Polluter Pays are part of customary international law and Indian law under Articles 21, 47, 48A, and 51A(g), shifting the onus of proof onto industry to show benignity, ordering ETPs and compensation recovery.',
    legalPrinciples: ['Sustainable Development', 'Precautionary Principle & Reversed Onus', 'Polluter Pays Principle'],
    constitutionalArticles: ['Article 21', 'Article 47', 'Article 48A', 'Article 51A(g)'],
    statutes: [
      {
        name: 'Environment & Constitutional Statutes',
        provisions: [
          'Articles 21, 47, 48A, 51A(g)',
          'Environment (Protection) Act, 1986 Sections 3 & 5',
          'Water Act, 1974',
          'National Green Tribunal Act, 2010 (later codified)',
        ],
      },
    ],
    legalKeywords: ['Sustainable Development', 'Precautionary Principle', 'Polluter Pays', 'Environmental Protection', 'Article 21', 'Tanneries'],
    constitutionalImpact: 'Anchored India’s environmental jurisprudence in internationally recognised sustainability norms.',
    longTermImpact: 'Explicitly codified in Section 20 of the National Green Tribunal Act, 2010.',
    timeline: [{ year: '1996', event: 'Supreme Court embeds Precautionary and Polluter Pays principles into Indian law.' }],
    relatedCases: ['mc-mehta-kamal-nath-1997-env', 'mc-mehta-oleum-1987-env'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
  {
    id: 'mc-mehta-kamal-nath-1997-env',
    canonicalKey: 'mc-mehta-kamal-nath-1997',
    slug: 'm-c-mehta-v-kamal-nath-1997',
    title: 'M.C. Mehta v. Kamal Nath',
    year: 1997,
    date: '',
    court: 'Supreme Court of India',
    origin: 'Indian Judicial Decision',
    citation: '(1997) 1 SCC 388',
    subject: 'Environment Law',
    judges: [],
    summary:
      'Introduced the Public Trust Doctrine into Indian environmental law, holding that natural resources like rivers, forests, air, and sea are held by the State as fiduciary trustee for the public and cannot be alienated for private commercial gain.',
    background:
      'Span Motels (linked to a Union Minister’s family) encroached on Himachal Pradesh forest land and diverted the Beas River course to protect motel property, causing severe flooding.',
    legalIssues: [
      'Can the State lease or alienate fragile riverbanks and forest lands for private commercial resorts, and what fiduciary duty applies?',
    ],
    petitionerArguments: ['Diverting a river and leasing protected forest violated ecological trust duties.'],
    respondentArguments: ['Lease was granted under State administrative discretion.'],
    judgment:
      'The Supreme Court quashed the lease under the Public Trust Doctrine, ordering restoration costs and exemplary damages based on Polluter Pays and Absolute Liability.',
    legalPrinciples: ['Public Trust Doctrine', 'Fiduciary Duty Over Natural Resources', 'Exemplary Environmental Damages'],
    constitutionalArticles: ['Article 21', 'Article 48A', 'Article 51A(g)'],
    statutes: [
      { name: 'Environmental & Forest Statutes', provisions: ['Articles 21, 48A, 51A(g)', 'Forest (Conservation) Act, 1980', 'Environment (Protection) Act, 1986 Section 3'] },
    ],
    legalKeywords: ['Public Trust Doctrine', 'Environmental Protection', 'Beas River', 'Exemplary Damages', 'Article 21'],
    constitutionalImpact: 'Restricted executive discretion to privatise natural commons.',
    longTermImpact: 'Foundational Indian precedent on public trust over water bodies, forests, and spectrum.',
    timeline: [{ year: '1997', event: 'Supreme Court incorporates Public Trust Doctrine into Indian environmental law.' }],
    relatedCases: ['vellore-citizens-1996-env', 'mc-mehta-oleum-1987-env'],
    images: [],
    sources: OFFICIAL_SOURCES,
  },
];
